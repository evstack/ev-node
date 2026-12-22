package store

import (
	"testing"

	"github.com/stretchr/testify/require"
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
