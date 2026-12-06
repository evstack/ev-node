package cache

import (
	"context"
	"errors"
	"fmt"

	"github.com/rs/zerolog"

	storepkg "github.com/evstack/ev-node/pkg/store"
	"github.com/evstack/ev-node/types"
)

// PendingHeaders tracks stored headers awaiting publication to the DA layer.
// The submitter sends headers in height order in size-limited batches. It
// advances the cursor through the prefix a DA response reports as submitted,
// which can be shorter than the batch. The cursor can also skip headers from
// other proposers or heights already included in DA.
// If a response is lost, the same headers may be submitted again.
type PendingHeaders struct {
	base *pendingBase[*types.SignedHeader]
}

var errInFlightHeader = errors.New("inflight header")

func fetchSignedHeader(ctx context.Context, store storepkg.Store, height uint64) (*types.SignedHeader, error) {
	header, err := store.GetHeader(ctx, height)
	if err != nil {
		return nil, err
	}
	// in the executor, WIP headers are temporarily stored. skip them until the process is completed
	if header.Height() == 0 {
		return nil, errInFlightHeader
	}
	return header, err
}

// NewPendingHeaders returns a new PendingHeaders struct
func NewPendingHeaders(store storepkg.Store, logger zerolog.Logger) (*PendingHeaders, error) {
	base, err := newPendingBase(store, logger, storepkg.LastSubmittedHeaderHeightKey, fetchSignedHeader)
	if err != nil {
		return nil, err
	}
	return &PendingHeaders{base: base}, nil
}

// GetPendingHeaders returns a sorted slice of pending headers along with their marshalled bytes.
func (ph *PendingHeaders) GetPendingHeaders(ctx context.Context) ([]*types.SignedHeader, [][]byte, error) {
	headers, err := ph.base.getPending(ctx)
	if err != nil {
		return nil, nil, err
	}

	if len(headers) == 0 {
		return nil, nil, nil
	}

	marshalled := make([][]byte, len(headers))
	for i, header := range headers {
		data, err := header.MarshalBinary()
		if err != nil {
			return nil, nil, fmt.Errorf("failed to marshal header at height %d: %w", header.Height(), err)
		}
		marshalled[i] = data
	}

	return headers, marshalled, nil
}

func (ph *PendingHeaders) NumPendingHeaders() uint64 {
	return ph.base.numPending()
}

func (ph *PendingHeaders) SetLastSubmittedHeaderHeight(ctx context.Context, newLastSubmittedHeaderHeight uint64) {
	ph.base.setLastSubmittedHeight(ctx, newLastSubmittedHeaderHeight)
}

func (ph *PendingHeaders) GetLastSubmittedHeaderHeight() uint64 {
	return ph.base.getLastSubmittedHeight()
}
