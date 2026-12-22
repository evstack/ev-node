window.BENCHMARK_DATA = {
  "lastUpdate": 1797944906825,
  "repoUrl": "https://github.com/evstack/ev-node",
  "entries": {
    "EVM Contract Roundtrip": [
      {
        "commit": {
          "author": {
            "email": "damiannolan@gmail.com",
            "name": "Damian Nolan",
            "username": "damiannolan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00123a5c91fd5c5a5803c78323c46e1488df8832",
          "message": "fix(store): lower default Badger compactors and make them configurable (#3547)\n\nEach compactor buffers whole SST files while rewriting them, so running up\nto 8 of them caused large memory spikes and OOM kills on nodes with big\nstores. Use Badger's default of 4 instead of scaling with the CPU count.\n\nAdd db_compactors (--evnode.db_compactors) so operators can tune it. Values\nbelow 2 are rejected: Badger refuses 1, and 0 disables compaction until\nwrites block.\n\nFewer compactors lower peak write throughput, so nodes with sustained heavy\nwrites may want to raise the value.",
          "timestamp": "2026-12-22T13:21:43+01:00",
          "tree_id": "303415f93e7808dd0d8bd22bdd69842a57cc7e8c",
          "url": "https://github.com/evstack/ev-node/commit/00123a5c91fd5c5a5803c78323c46e1488df8832"
        },
        "date": 1797942504966,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 899303130,
            "unit": "ns/op\t 4244852 B/op\t   36016 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 899303130,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4244852,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 36016,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "damiannolan@gmail.com",
            "name": "Damian Nolan",
            "username": "damiannolan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc0aa525420d540137822cc2f0cf7fa72ee95452",
          "message": "fix(config): apply settings from environment variables (#3548)\n\n* fix(config): apply settings from environment variables\n\nSetting an evnode option through an environment variable, such as\nevm_DB_PATH, stopped the node from starting with \"no such flag -db_path\":\nbindFlags looked the flag up without its evnode. prefix.\n\nAlso stop viper matching unprefixed variables. They hit the same error\nbefore, but with the lookup fixed, an unrelated DB_PATH in the environment\nwould silently point the node at a different database.\n\n* fix(config): resolve environment variables the same way in every command\n\nLoad only read variables for options the running command had flags for. With\nevm_DB_PATH set, start opened that database while rollback and unsafe-clean\nfell back to the YAML or default path, so unsafe-clean could delete the wrong\ndata directory. Bind every evnode option regardless of the command's flags.\n\nAlso stop init overwriting the loaded aggregator setting with its flag value,\nwhich ignored the environment variable and skipped creating the signer.",
          "timestamp": "2026-12-22T14:02:57+01:00",
          "tree_id": "8d56c94592f18488ea2ceb4935df6382d51b1a96",
          "url": "https://github.com/evstack/ev-node/commit/cc0aa525420d540137822cc2f0cf7fa72ee95452"
        },
        "date": 1797944898660,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 923128400,
            "unit": "ns/op\t 4315920 B/op\t   37094 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 923128400,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4315920,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 37094,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      }
    ],
    "Block Executor Benchmark": [
      {
        "commit": {
          "author": {
            "email": "damiannolan@gmail.com",
            "name": "Damian Nolan",
            "username": "damiannolan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00123a5c91fd5c5a5803c78323c46e1488df8832",
          "message": "fix(store): lower default Badger compactors and make them configurable (#3547)\n\nEach compactor buffers whole SST files while rewriting them, so running up\nto 8 of them caused large memory spikes and OOM kills on nodes with big\nstores. Use Badger's default of 4 instead of scaling with the CPU count.\n\nAdd db_compactors (--evnode.db_compactors) so operators can tune it. Values\nbelow 2 are rejected: Badger refuses 1, and 0 disables compaction until\nwrites block.\n\nFewer compactors lower peak write throughput, so nodes with sustained heavy\nwrites may want to raise the value.",
          "timestamp": "2026-12-22T13:21:43+01:00",
          "tree_id": "303415f93e7808dd0d8bd22bdd69842a57cc7e8c",
          "url": "https://github.com/evstack/ev-node/commit/00123a5c91fd5c5a5803c78323c46e1488df8832"
        },
        "date": 1797942511503,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 37185,
            "unit": "ns/op\t    4866 B/op\t      51 allocs/op",
            "extra": "32664 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 37185,
            "unit": "ns/op",
            "extra": "32664 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4866,
            "unit": "B/op",
            "extra": "32664 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "32664 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 37313,
            "unit": "ns/op\t    5067 B/op\t      55 allocs/op",
            "extra": "32313 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 37313,
            "unit": "ns/op",
            "extra": "32313 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5067,
            "unit": "B/op",
            "extra": "32313 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "32313 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 44471,
            "unit": "ns/op\t   10380 B/op\t      55 allocs/op",
            "extra": "27236 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 44471,
            "unit": "ns/op",
            "extra": "27236 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10380,
            "unit": "B/op",
            "extra": "27236 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "27236 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "damiannolan@gmail.com",
            "name": "Damian Nolan",
            "username": "damiannolan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc0aa525420d540137822cc2f0cf7fa72ee95452",
          "message": "fix(config): apply settings from environment variables (#3548)\n\n* fix(config): apply settings from environment variables\n\nSetting an evnode option through an environment variable, such as\nevm_DB_PATH, stopped the node from starting with \"no such flag -db_path\":\nbindFlags looked the flag up without its evnode. prefix.\n\nAlso stop viper matching unprefixed variables. They hit the same error\nbefore, but with the lookup fixed, an unrelated DB_PATH in the environment\nwould silently point the node at a different database.\n\n* fix(config): resolve environment variables the same way in every command\n\nLoad only read variables for options the running command had flags for. With\nevm_DB_PATH set, start opened that database while rollback and unsafe-clean\nfell back to the YAML or default path, so unsafe-clean could delete the wrong\ndata directory. Bind every evnode option regardless of the command's flags.\n\nAlso stop init overwriting the loaded aggregator setting with its flag value,\nwhich ignored the environment variable and skipped creating the signer.",
          "timestamp": "2026-12-22T14:02:57+01:00",
          "tree_id": "8d56c94592f18488ea2ceb4935df6382d51b1a96",
          "url": "https://github.com/evstack/ev-node/commit/cc0aa525420d540137822cc2f0cf7fa72ee95452"
        },
        "date": 1797944906338,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 30540,
            "unit": "ns/op\t    4776 B/op\t      51 allocs/op",
            "extra": "36969 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 30540,
            "unit": "ns/op",
            "extra": "36969 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4776,
            "unit": "B/op",
            "extra": "36969 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "36969 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 27917,
            "unit": "ns/op\t    4975 B/op\t      55 allocs/op",
            "extra": "36616 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 27917,
            "unit": "ns/op",
            "extra": "36616 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 4975,
            "unit": "B/op",
            "extra": "36616 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "36616 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 33562,
            "unit": "ns/op\t   10165 B/op\t      55 allocs/op",
            "extra": "35511 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 33562,
            "unit": "ns/op",
            "extra": "35511 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10165,
            "unit": "B/op",
            "extra": "35511 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "35511 times\n4 procs"
          }
        ]
      }
    ]
  }
}