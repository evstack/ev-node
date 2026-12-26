window.BENCHMARK_DATA = {
  "lastUpdate": 1798289669226,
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
          "id": "ee4b8c8af4fe4bb2b7f06adfd4768497cc69697e",
          "message": "feat(store): make the Badger value threshold and other options configurable (#3550)\n\n* feat(store): make the Badger value threshold and other options configurable\n\nBadger keeps values below 1 MiB in its SST files, so practically all block\ndata is rewritten on every compaction, which causes large memory spikes on\nchains with big blocks. Add db_value_threshold so operators can move larger\nvalues to the value log, which compaction does not rewrite. The default is\nunchanged because the value log is not compressed and uses more disk.\n\nAdd db_badger_options to override other Badger options without a new\nrelease. Options that would lose data, bypass safety checks or conflict with\na dedicated setting are rejected.\n\nThe threshold only applies to new writes. Existing data stays in the SST\nfiles unless the store is copied into a new one.\n\n* fix(store): reject Badger options that can make the store unreadable\n\nRaising maxlevels leaves a store that default options cannot reopen, even\nafter a clean shutdown. vlogpercentile replaces db_value_threshold at\nruntime. Reject both in db_badger_options.\n\nDocument the memtablesize constraints: the value threshold must fit within\n15% of it, and a larger value must be kept until a clean shutdown.",
          "timestamp": "2026-12-26T13:48:46+01:00",
          "tree_id": "161bc12be6609a76e292b0b68c3dfc38cc8c505c",
          "url": "https://github.com/evstack/ev-node/commit/ee4b8c8af4fe4bb2b7f06adfd4768497cc69697e"
        },
        "date": 1798289664663,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 917491210,
            "unit": "ns/op\t 4301848 B/op\t   36845 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 917491210,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4301848,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 36845,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      }
    ]
  }
}