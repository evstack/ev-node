package store

import (
	"testing"

	badger4 "github.com/ipfs/go-ds-badger4"
	"github.com/stretchr/testify/require"

	"github.com/evstack/ev-node/pkg/config"
)

func TestNumCompactors(t *testing.T) {
	opts := BadgerOptions()
	require.Equal(t, 4, opts.NumCompactors)

	WithNumCompactors(2)(opts)
	require.Equal(t, 2, opts.NumCompactors)

	// Badger refuses to open with a single compactor, so an error here shows the
	// option reaches the database.
	_, err := NewDefaultKVStore(t.TempDir(), "db", "test", WithNumCompactors(1))
	require.ErrorContains(t, err, "compactor")
}

func TestWithConfig(t *testing.T) {
	open := func(cfg config.Config) badger4.Options {
		kv, err := NewDefaultKVStore(t.TempDir(), "db", "test", WithConfig(cfg))
		require.NoError(t, err)
		defer kv.Close()
		return badger4.Options{Options: kv.(*badger4.Datastore).DB.Opts()}
	}

	def := open(config.DefaultConfig())
	require.Equal(t, 4, def.NumCompactors)
	require.Equal(t, int64(1<<20), def.ValueThreshold)
	require.Equal(t, 10, def.NumLevelZeroTables)

	cfg := config.DefaultConfig()
	cfg.DBCompactors = 2
	cfg.DBValueThreshold = 1024
	cfg.DBBadgerOptions = "numlevelzerotables=5; compression=none"
	got := open(cfg)
	require.Equal(t, 2, got.NumCompactors)
	require.Equal(t, int64(1024), got.ValueThreshold)
	require.Equal(t, 5, got.NumLevelZeroTables)
	require.Zero(t, got.Compression)
	// Options that are not overridden keep ev-node's values.
	require.Equal(t, 20, got.NumLevelZeroTablesStall)
	require.Equal(t, DefaultBadgerIndexCacheSize, got.IndexCacheSize)
	require.False(t, got.DetectConflicts)
}
