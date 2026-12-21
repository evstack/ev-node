package block

import (
	"context"
	crand "crypto/rand"
	"errors"
	"testing"
	"testing/synctest"
	"time"

	"github.com/ipfs/go-datastore"
	"github.com/ipfs/go-datastore/sync"
	"github.com/libp2p/go-libp2p/core/crypto"
	"github.com/rs/zerolog"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/require"

	"github.com/evstack/ev-node/block/internal/cache"
	coresequencer "github.com/evstack/ev-node/core/sequencer"
	"github.com/evstack/ev-node/pkg/config"
	datypes "github.com/evstack/ev-node/pkg/da/types"
	"github.com/evstack/ev-node/pkg/genesis"
	"github.com/evstack/ev-node/pkg/signer/noop"
	"github.com/evstack/ev-node/pkg/store"
	testmocks "github.com/evstack/ev-node/test/mocks"
	extmocks "github.com/evstack/ev-node/test/mocks/external"
	"github.com/evstack/ev-node/types"
)

// noopDAHintAppender is a no-op implementation of DAHintAppender for testing
type noopDAHintAppender struct{}

func (n noopDAHintAppender) AppendDAHint(ctx context.Context, daHeight uint64, heights ...uint64) error {
	return nil
}

func TestBlockComponents_ExecutionClientFailure_StopsNode(t *testing.T) {
	// Test the error channel mechanism works as intended

	// Create a mock component that simulates execution client failure
	errorCh := make(chan error, 1)
	criticalError := errors.New("execution client connection lost")

	// Create BlockComponents with error channel
	bc := &Components{
		errorCh: errorCh,
	}

	// Simulate an execution client failure by sending error to channel
	go func() {
		time.Sleep(50 * time.Millisecond) // Small delay to ensure Start() is running
		errorCh <- criticalError
	}()

	// Start should block until error is received, then return the error
	ctx := context.Background()
	err := bc.Start(ctx)

	// Verify the error is properly wrapped and returned
	require.Error(t, err)
	assert.Contains(t, err.Error(), "critical execution client failure")
	assert.Contains(t, err.Error(), "execution client connection lost")
}

func TestBlockComponents_StartStop_Lifecycle(t *testing.T) {
	// Simple lifecycle test without creating full components
	bc := &Components{
		errorCh: make(chan error, 1),
	}

	// Test that Start and Stop work without hanging
	ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
	defer cancel()

	// Start should complete when context is cancelled
	err := bc.Start(ctx)
	assert.Contains(t, err.Error(), "context")
}

func TestNewSyncComponents_Creation(t *testing.T) {
	ds := sync.MutexWrap(datastore.NewMapDatastore())
	memStore := store.New(ds)

	cfg := config.DefaultConfig()
	gen := genesis.Genesis{
		ChainID:         "test-chain",
		InitialHeight:   1,
		StartTime:       time.Now(),
		ProposerAddress: []byte("test-proposer"),
	}

	mockExec := testmocks.NewMockExecutor(t)
	daClient := testmocks.NewMockClient(t)
	daClient.On("GetHeaderNamespace").Return(datypes.NamespaceFromString("ns").Bytes()).Maybe()
	daClient.On("GetDataNamespace").Return(datypes.NamespaceFromString("data-ns").Bytes()).Maybe()
	daClient.On("GetForcedInclusionNamespace").Return([]byte(nil)).Maybe()
	daClient.On("HasForcedInclusionNamespace").Return(false).Maybe()

	// Create mock P2P stores
	mockHeaderStore := extmocks.NewMockStore[*types.P2PSignedHeader](t)
	mockDataStore := extmocks.NewMockStore[*types.P2PData](t)

	// Create noop DAHintAppenders for testing
	headerHintAppender := noopDAHintAppender{}
	dataHintAppender := noopDAHintAppender{}

	// Just test that the constructor doesn't panic - don't start the components
	// to avoid P2P store dependencies
	components, err := NewSyncComponents(
		cfg,
		gen,
		memStore,
		mockExec,
		daClient,
		mockHeaderStore,
		mockDataStore,
		headerHintAppender,
		dataHintAppender,
		zerolog.Nop(),
		NopMetrics(),
		DefaultBlockOptions(),
		nil,
		nil,
	)

	require.NoError(t, err)
	assert.NotNil(t, components)
	assert.NotNil(t, components.Syncer)
	assert.NotNil(t, components.Submitter)
	assert.NotNil(t, components.Cache)
	assert.NotNil(t, components.Pruner)
	assert.NotNil(t, components.errorCh)
	assert.Nil(t, components.Executor) // Sync nodes don't have executors
}

// A proposer demoted by a rotation runs as a sync node. Given its signer, it
// keeps posting the blocks it produced that are not yet on DA.
func TestNewSyncComponents_WithSignerPostsOwnBlocks(t *testing.T) {
	ctx := t.Context()
	memStore := store.New(sync.MutexWrap(datastore.NewMapDatastore()))

	priv, _, err := crypto.GenerateEd25519Key(crand.Reader)
	require.NoError(t, err)
	signer, err := noop.NewNoopSigner(priv)
	require.NoError(t, err)
	addr, err := signer.GetAddress()
	require.NoError(t, err)
	pub, err := signer.GetPublic()
	require.NoError(t, err)

	gen := genesis.Genesis{ChainID: "test-chain", InitialHeight: 1, StartTime: time.Now(), ProposerAddress: addr}
	header := &types.SignedHeader{
		Header: types.Header{BaseHeader: types.BaseHeader{ChainID: gen.ChainID, Height: 1, Time: uint64(time.Now().UnixNano())}, ProposerAddress: addr},
		Signer: types.Signer{PubKey: pub, Address: addr},
	}
	data := &types.Data{Metadata: &types.Metadata{ChainID: gen.ChainID, Height: 1}, Txs: types.Txs{types.Tx("tx")}}
	batch, err := memStore.NewBatch(ctx)
	require.NoError(t, err)
	require.NoError(t, batch.SaveBlockData(header, data, &types.Signature{}))
	require.NoError(t, batch.SetHeight(1))
	require.NoError(t, batch.Commit())

	cfg := config.DefaultConfig()
	cfg.DA.BlockTime.Duration = 100 * time.Millisecond
	daClient := testmocks.NewMockClient(t)
	daClient.On("GetHeaderNamespace").Return(datypes.NamespaceFromString("ns").Bytes()).Maybe()
	daClient.On("GetDataNamespace").Return(datypes.NamespaceFromString("data-ns").Bytes()).Maybe()
	daClient.On("GetForcedInclusionNamespace").Return([]byte(nil)).Maybe()
	daClient.On("HasForcedInclusionNamespace").Return(false).Maybe()
	submitted := make(chan struct{}, 2)
	daClient.On("Submit", mock.Anything, mock.Anything, mock.Anything, mock.Anything, mock.Anything).
		Run(func(mock.Arguments) { submitted <- struct{}{} }).
		Return(datypes.ResultSubmit{BaseResult: datypes.BaseResult{Code: datypes.StatusSuccess, SubmittedCount: 1, Height: 1}})

	components, err := NewSyncComponents(
		cfg,
		gen,
		memStore,
		testmocks.NewMockExecutor(t),
		daClient,
		extmocks.NewMockStore[*types.P2PSignedHeader](t),
		extmocks.NewMockStore[*types.P2PData](t),
		noopDAHintAppender{},
		noopDAHintAppender{},
		zerolog.Nop(),
		NopMetrics(),
		DefaultBlockOptions(),
		nil,
		signer,
	)
	require.NoError(t, err)
	require.NoError(t, components.Submitter.Start(ctx))
	t.Cleanup(func() { _ = components.Submitter.Stop() })

	for range 2 { // header and data
		select {
		case <-submitted:
		case <-time.After(5 * time.Second):
			t.Fatal("sync node with a signer did not post its own block")
		}
	}
}

func TestNewSyncComponents_WithoutDA(t *testing.T) {
	ds := sync.MutexWrap(datastore.NewMapDatastore())
	memStore := store.New(ds)

	cfg := config.DefaultConfig()
	gen := genesis.Genesis{
		ChainID:         "test-chain",
		InitialHeight:   1,
		StartTime:       time.Now(),
		ProposerAddress: []byte("test-proposer"),
	}

	components, err := NewSyncComponents(
		cfg,
		gen,
		memStore,
		testmocks.NewMockExecutor(t),
		nil,
		extmocks.NewMockStore[*types.P2PSignedHeader](t),
		extmocks.NewMockStore[*types.P2PData](t),
		noopDAHintAppender{},
		noopDAHintAppender{},
		zerolog.Nop(),
		NopMetrics(),
		DefaultBlockOptions(),
		nil,
		nil,
	)

	require.NoError(t, err)
	assert.NotNil(t, components.Syncer)
	assert.Nil(t, components.Submitter)
}

func TestNewSyncComponents_WithoutDADoesNotRestoreDAInclusionCache(t *testing.T) {
	daConfig := config.DefaultConfig()
	daConfig.DA.Address = "ws://da.example.invalid"
	require.True(t, daConfig.DAEnabled())

	rootDir := t.TempDir()
	database, err := store.NewDefaultKVStore(rootDir, "data", "ev-node")
	require.NoError(t, err)
	diskStore := store.New(store.NewEvNodeKVStore(database))

	previousDAManager, err := cache.NewManager(daConfig, diskStore, zerolog.Nop())
	require.NoError(t, err)
	previousDAManager.SetHeaderDAIncluded("persisted-da-header", 9001, 42)
	previousDAManager.SetDataDAIncluded("persisted-da-data", 9001, 42)
	require.NoError(t, previousDAManager.SaveToStore())
	require.NoError(t, diskStore.Close())

	reopenedDatabase, err := store.NewDefaultKVStore(rootDir, "data", "ev-node")
	require.NoError(t, err)
	reopenedStore := store.New(store.NewEvNodeKVStore(reopenedDatabase))
	t.Cleanup(func() {
		require.NoError(t, reopenedStore.Close())
	})

	p2pConfig := config.DefaultConfig()
	require.False(t, p2pConfig.DAEnabled())

	components, err := NewSyncComponents(
		p2pConfig,
		genesis.Genesis{
			ChainID:         "da-to-p2p-repro",
			InitialHeight:   1,
			StartTime:       time.Now(),
			ProposerAddress: []byte("test-proposer"),
		},
		reopenedStore,
		testmocks.NewMockExecutor(t),
		nil,
		extmocks.NewMockStore[*types.P2PSignedHeader](t),
		extmocks.NewMockStore[*types.P2PData](t),
		noopDAHintAppender{},
		noopDAHintAppender{},
		zerolog.Nop(),
		NopMetrics(),
		DefaultBlockOptions(),
		nil,
		nil,
	)
	require.NoError(t, err)
	require.Nil(t, components.Submitter)

	_, headerLoaded := components.Cache.GetHeaderDAIncludedByHeight(42)
	_, dataLoaded := components.Cache.GetDataDAIncludedByHeight(42)
	require.False(t, headerLoaded, "P2P-only startup must not restore persisted DA header state")
	require.False(t, dataLoaded, "P2P-only startup must not restore persisted DA data state")
}

func TestNewAggregatorComponents_Creation(t *testing.T) {
	ds := sync.MutexWrap(datastore.NewMapDatastore())
	memStore := store.New(ds)

	cfg := config.DefaultConfig()

	// Create a test signer first
	priv, _, err := crypto.GenerateEd25519Key(crand.Reader)
	require.NoError(t, err)
	mockSigner, err := noop.NewNoopSigner(priv)
	require.NoError(t, err)

	// Get the signer's address to use as proposer
	signerAddr, err := mockSigner.GetAddress()
	require.NoError(t, err)

	gen := genesis.Genesis{
		ChainID:         "test-chain",
		InitialHeight:   1,
		StartTime:       time.Now(),
		ProposerAddress: signerAddr,
	}

	mockExec := testmocks.NewMockExecutor(t)
	mockSeq := testmocks.NewMockSequencer(t)
	daClient := testmocks.NewMockClient(t)
	daClient.On("GetHeaderNamespace").Return(datypes.NamespaceFromString("ns").Bytes()).Maybe()
	daClient.On("GetDataNamespace").Return(datypes.NamespaceFromString("data-ns").Bytes()).Maybe()
	daClient.On("GetForcedInclusionNamespace").Return([]byte(nil)).Maybe()
	daClient.On("HasForcedInclusionNamespace").Return(false).Maybe()

	components, err := newAggregatorComponents(
		cfg,
		gen,
		memStore,
		mockExec,
		mockSeq,
		daClient,
		mockSigner,
		nil, // header broadcaster
		nil, // data broadcaster
		zerolog.Nop(),
		NopMetrics(),
		DefaultBlockOptions(),
		nil, // raftNode
	)

	require.NoError(t, err)
	assert.NotNil(t, components)
	assert.NotNil(t, components.Executor)
	assert.NotNil(t, components.Submitter)
	assert.NotNil(t, components.Cache)
	assert.NotNil(t, components.Pruner)
	assert.NotNil(t, components.errorCh)
	assert.Nil(t, components.Syncer) // Aggregator nodes currently don't create syncers in this constructor
}

func TestExecutor_RealExecutionClientFailure_StopsNode(t *testing.T) {
	// This test verifies that when the executor's execution client calls fail,
	// the error is properly propagated through the error channel and stops the node
	synctest.Test(t, func(t *testing.T) {
		ds := sync.MutexWrap(datastore.NewMapDatastore())
		memStore := store.New(ds)

		cfg := config.DefaultConfig()
		cfg.Node.BlockTime.Duration = 50 * time.Millisecond // Fast for testing

		// Create test signer
		priv, _, err := crypto.GenerateEd25519Key(crand.Reader)
		require.NoError(t, err)
		testSigner, err := noop.NewNoopSigner(priv)
		require.NoError(t, err)
		addr, err := testSigner.GetAddress()
		require.NoError(t, err)

		gen := genesis.Genesis{
			ChainID:         "test-chain",
			InitialHeight:   1,
			StartTime:       time.Now().Add(-time.Second), // Start in past to trigger immediate execution
			ProposerAddress: addr,
		}

		// Create mock executor that will fail on ExecuteTxs
		mockExec := testmocks.NewMockExecutor(t)
		mockSeq := testmocks.NewMockSequencer(t)
		daClient := testmocks.NewMockClient(t)
		daClient.On("GetHeaderNamespace").Return(datypes.NamespaceFromString("ns").Bytes()).Maybe()
		daClient.On("GetDataNamespace").Return(datypes.NamespaceFromString("data-ns").Bytes()).Maybe()
		daClient.On("GetForcedInclusionNamespace").Return([]byte(nil)).Maybe()
		daClient.On("HasForcedInclusionNamespace").Return(false).Maybe()

		// Mock InitChain to succeed initially
		mockExec.On("InitChain", mock.Anything, mock.Anything, mock.Anything, mock.Anything).
			Return([]byte("state-root"), nil).Once()

		// Mock SetDAHeight to be called during initialization
		mockSeq.On("SetDAHeight", uint64(0)).Return().Once()

		// Mock GetNextBatch to return empty batch
		mockSeq.On("GetNextBatch", mock.Anything, mock.Anything).
			Return(&coresequencer.GetNextBatchResponse{
				Batch:     &coresequencer.Batch{Transactions: nil},
				Timestamp: time.Now(),
			}, nil).Maybe()

		// Mock GetTxs for reaper (return empty to avoid interfering with test)
		mockExec.On("GetTxs", mock.Anything).
			Return([][]byte{}, nil).Maybe()

		// Mock ExecuteTxs to fail with a critical error
		criticalError := errors.New("execution client RPC connection failed")
		mockExec.On("ExecuteTxs", mock.Anything, mock.Anything, mock.Anything, mock.Anything, mock.Anything).
			Return(nil, criticalError).Maybe()

		// Create aggregator node
		components, err := newAggregatorComponents(
			cfg,
			gen,
			memStore,
			mockExec,
			mockSeq,
			daClient,
			testSigner,
			nil, // header broadcaster
			nil, // data broadcaster
			zerolog.Nop(),
			NopMetrics(),
			DefaultBlockOptions(),
			nil, // raftNode
		)
		require.NoError(t, err)

		// Start should return with error when execution client fails.
		// With synctest the fake clock advances the retry delays instantly.
		ctx, cancel := context.WithTimeout(t.Context(), 35*time.Second)
		defer cancel()

		// Run Start in a goroutine to handle the blocking call
		startErrCh := make(chan error, 1)
		go func() {
			startErrCh <- components.Start(ctx)
		}()

		// Wait for either the error or timeout
		synctest.Wait()
		select {
		case err = <-startErrCh:
			// We expect an error containing the critical execution client failure
			require.Error(t, err)
			assert.Contains(t, err.Error(), "critical execution client failure")
			assert.Contains(t, err.Error(), "execution client RPC connection failed")
		case <-ctx.Done():
			t.Fatal("timeout waiting for critical error to propagate")
		}

		// Clean up
		stopErr := components.Stop()
		assert.NoError(t, stopErr)
	})
}
