package cmd

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/spf13/cobra"
	"github.com/stretchr/testify/require"

	rollconf "github.com/evstack/ev-node/pkg/config"
)

func TestInitCommand_AggregatorFromEnv(t *testing.T) {
	home := t.TempDir()
	passphraseFile := filepath.Join(home, "passphrase")
	require.NoError(t, os.WriteFile(passphraseFile, []byte("test"), 0o600))

	executable, err := os.Executable()
	require.NoError(t, err)
	t.Setenv(filepath.Base(executable)+"_NODE.AGGREGATOR", "true")

	cmd := &cobra.Command{Use: "test"}
	cmd.AddCommand(InitCmd())
	rollconf.AddGlobalFlags(cmd, "evm")
	cmd.SetArgs([]string{"init", "--home", home, "--evnode.signer.passphrase_file", passphraseFile})
	require.NoError(t, cmd.Execute())

	content, err := os.ReadFile(filepath.Join(home, "config", rollconf.ConfigName)) //nolint:gosec // test-controlled path
	require.NoError(t, err)
	require.Contains(t, string(content), "aggregator: true")
	require.FileExists(t, filepath.Join(home, "config", "signer.json"))
}
