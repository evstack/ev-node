package store

import (
	badger4 "github.com/ipfs/go-ds-badger4"

	"github.com/evstack/ev-node/pkg/config"
)

const (
	// DefaultBadgerIndexCacheSize bounds Badger's table index and bloom filter
	// cache to avoid growth with chain length.
	DefaultBadgerIndexCacheSize int64 = 256 << 20 // 256 MiB
)

// BadgerOptions returns ev-node tuned Badger options for the node workload.
// These defaults favor write throughput for append-heavy usage.
func BadgerOptions() *badger4.Options {
	opts := badger4.DefaultOptions

	// Bound Badger-owned caches explicitly instead of inheriting a large block
	// cache and an unbounded index cache from the upstream defaults.
	opts.Options = opts.WithIndexCacheSize(DefaultBadgerIndexCacheSize)
	// Disable conflict detection to reduce write overhead; ev-node does not rely
	// on Badger's multi-writer conflict checks for correctness.
	opts.Options = opts.WithDetectConflicts(false)
	// Allow more L0 tables before compaction kicks in to smooth bursty ingest.
	opts.Options = opts.WithNumLevelZeroTables(10)
	// Stall threshold is raised to avoid write throttling under heavy load.
	opts.Options = opts.WithNumLevelZeroTablesStall(20)

	return &opts
}

// KVStoreOption overrides one of the BadgerOptions defaults.
type KVStoreOption func(*badger4.Options)

// WithNumCompactors sets the number of concurrent Badger compaction workers.
// Each worker buffers whole SST files while rewriting them, so peak memory
// during compaction grows with this value.
func WithNumCompactors(n int) KVStoreOption {
	return func(opts *badger4.Options) {
		opts.Options = opts.WithNumCompactors(n)
	}
}

// WithConfig applies the database settings of the node config. The config must
// have been validated: Badger exits the process on malformed DBBadgerOptions.
func WithConfig(cfg config.Config) KVStoreOption {
	return func(opts *badger4.Options) {
		WithNumCompactors(cfg.DBCompactors)(opts)
		opts.Options = opts.WithValueThreshold(cfg.DBValueThreshold)
		if cfg.DBBadgerOptions != "" {
			opts.Options = opts.FromSuperFlag(cfg.DBBadgerOptions)
		}
	}
}
