package genesis

import (
	"testing"
	"time"
)

func TestGenesisRejectsEmptyProposerAddress(t *testing.T) {
	for _, address := range [][]byte{nil, {}} {
		genesis := NewGenesis("test", 1, time.Now(), address)
		if err := genesis.Validate(); err == nil {
			t.Errorf("accepted empty proposer address %#v", address)
		}
	}
	genesis := NewGenesis("test", 1, time.Now(), make([]byte, 20))
	if err := genesis.Validate(); err != nil {
		t.Fatal(err)
	}
}
