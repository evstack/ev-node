window.BENCHMARK_DATA = {
  "lastUpdate": 1797942511956,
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
      }
    ]
  }
}