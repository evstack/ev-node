window.BENCHMARK_DATA = {
  "lastUpdate": 1797428289460,
  "repoUrl": "https://github.com/evstack/ev-node",
  "entries": {
    "EVM Contract Roundtrip": [
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "010ab7b725131066a7ff2f8e4d587f5ee946fc3a",
          "message": "fix(p2p): add p2p.announce_addresses to override advertised addresses (#3510)\n\n* feat(p2p): add p2p.announce_addresses to override advertised addresses\n\nNodes running in containers without host networking (or behind NAT)\nadvertised only their loopback/Docker bridge addresses, so remote peers\ncould not dial them. The new option installs a libp2p AddrsFactory that\nreplaces the auto-detected addresses with the configured multiaddrs for\nidentify, the DHT and namespace discovery.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(p2p): reject announce addresses that parse to an empty list\n\nA value made only of separators (e.g. \",\") passed the empty-string guard\nand installed an AddrsFactory returning no addresses, so the node\nadvertised nothing. Also make the test order-independent (libp2p sorts\nthe factory output), align the p2p README table and link the PR in the\nchangelog.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T13:27:14Z",
          "tree_id": "96b8a91e956c5eca9343594e59811b7e864ec898",
          "url": "https://github.com/evstack/ev-node/commit/010ab7b725131066a7ff2f8e4d587f5ee946fc3a"
        },
        "date": 1795614988408,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 924299566,
            "unit": "ns/op\t 4278304 B/op\t   37209 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 924299566,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4278304,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 37209,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8626b1094d670805387d258534fb5113cd0c006",
          "message": "ci: automate releases on semver tags (#3518)\n\n* Froze CHANGELOG.md: replaced the [Unreleased] block (#3510) with a note\n\n* Added optional boolean input `latest` (default false) to docker-build-pu\n\n* Added cliff.toml at the repo root as specified; verified with git-cliff\n\n* Removed the orphaned [Unreleased] link reference definition (and precedi\n\n* Added .github/workflows/release.yml: a release workflow triggered by v*.\n\n* Deleted .github/workflows/release-github.yml and .github/workflows/relea\n\n* Rewrote RELEASE.md around a tag-driven 'Cutting a Release' flow with PR-\n\n* RELEASE.md: keep the apps/* replace directives so images built from the\n\n* Verified release flow (actionlint, git-cliff v1.2.3..v1.3.0 and v1.0.0..\n\n* Removed the stray NOTES.md dry-run artifact from the repo root.\n\n* Fixed all 5 findings: added v1.4.0/v1.4.1 CHANGELOG sections and moved t",
          "timestamp": "2026-11-26T15:40:19Z",
          "tree_id": "530db3fac7925fec1363b2cdb47303c35f758580",
          "url": "https://github.com/evstack/ev-node/commit/e8626b1094d670805387d258534fb5113cd0c006"
        },
        "date": 1795709498879,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 910311228,
            "unit": "ns/op\t 4239972 B/op\t   36574 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 910311228,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4239972,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 36574,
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
          "id": "4641cdc0e58ac8d0f0649612237672f39e535ac8",
          "message": "fix(syncing): authenticate DA blobs before acting on them (#3525)\n\n* fix(syncing): authenticate DA blobs before acting on them\n\nThe DA retriever marked every decoded blob as DA included and let the\nfirst header or data blob for a height take that height's slot, before\nchecking who signed it. Blobs from any key could stall DA sync or mark a\nheight as DA included.\n\nDecoded blobs are now candidates only. For heights the node already\nholds, only blobs matching the stored block are marked. For future\nheights, a header is emitted once it is signed by the expected proposer\nand has the data it commits to, and DA inclusion is marked at that point.\n\n* test(e2e): cover DA blobs posted by a non-sequencer key\n\n* test: rename DA outsider tests to unexpected-signer naming\n\nRenames the e2e file to da_blob_sync_e2e_test.go and the tests and helpers\ncovering DA blobs signed by a key other than the expected proposer. No\nbehaviour change.\n\n* fix(syncing): require DA data to be signed by the header's proposer\n\ndataFor fell back to data signed by any key when the proposer's copy had\nnot arrived. types.Validate and the DA commitment do not cover\nLastDataHash, so a copy of a block's transactions re-signed with a forged\nLastDataHash could be stored by a DA-only node. Its stored data hash then\ndiverges from the canonical one, breaking P2P data sync at the next height.\n\nOnly accept data signed by the header's proposer. Headers already have to\ncome from that key, so this adds no new constraint on honest submitters.\n\n* refactor(syncing): drop unused genesis parameter from assertValidSignedData\n\nThe proposer is checked against the signer key when data is matched to a\nheader, not here, so the parameter only suggested a check that is not made.\n\n* test(syncing): cover a rotated proposer's header arriving before the rotation\n\nA DA-only node catching up can see the new proposer's header while it still\npredicts the old one. The header must be held as a candidate and emitted\nonce the rotation is applied, not dropped.\n\n* fix(syncing): address review findings on held DA candidates\n\n- Events carry the DA height the block was posted at, not the height it\n  was released at. A block held for a rotation was otherwise checked for\n  forced inclusion against the wrong DA height.\n- Held candidates are re-matched at DA heights with no blobs, so a\n  rotated proposer's block is released on an idle chain.\n- Heights the node already holds only mark data DA included when it is\n  signed by the stored block's proposer.\n- Headers whose Signer.Address does not match their key are dropped on\n  decode, so they cannot be deduplicated against the real header.\n- Fix lint findings in the retriever and its tests.\n\n* fix(syncing): address CodeRabbit review on DA candidate handling\n\n- An inline subscription event counts as done only if a block completed\n  at that DA height. Blocks released from earlier heights are still\n  delivered, but no longer let the subscriber skip the other namespace\n  of a split height.\n- Read the expected proposer before checking whether a height is synced,\n  so a block committed between the two reads cannot fall back to the\n  genesis proposer.\n- The DA inclusion e2e test fails on metadata read errors instead of\n  treating them as \"not included\", and its comment describes the\n  settlement path it covers.\n\n* fix(syncing): release held DA blocks when a proposer rotation is applied\n\nBlocks from a rotated proposer that land on DA before the rotation is\napplied are held by the retriever. They were only rechecked when the\nretriever processed another DA height. In subscription mode the follower\nonly sees heights with blobs in the chain's namespaces, so after\ncatch-up a held block waited for the next blob, indefinitely on an idle\nchain.\n\nWhen applying a block changes the next proposer, the syncer now asks the\nretriever for held blocks that have become valid and pipes them in.\n\n* fix(submitting): count DA inclusion only for the stored block's markers\n\nThe retriever marks a future height DA included when its header and data\ncome from the proposer the node expects. Before a rotation is applied\nthat is still the old proposer, so a block it signs for a later height\nleaves markers behind. The DA inclusion loop looked markers up by height\nonly, so it could count a height as DA included from those markers when\nthe accepted proposer's header or data was not on DA.\n\nIsHeightDAIncluded and setNodeHeightToDAHeight now take the stored\nheader and accept a height only when its markers are for that block's\nheader hash and data commitment. Placeholders restored from the store\nafter a restart still count, since their hash is not known.\n\nAlso keep handing off released held blocks when PipeEvent fails on\nshutdown; it keeps each one as pending.\n\n* fix(syncing): dedup DA candidates in constant time and pair split synced blocks\n\n- Held header and data candidates were deduplicated by comparing each new\n  blob with every one held at its height, hashing both headers each time,\n  under the retriever lock. Anyone can post many distinct blobs for one\n  height, so this was quadratic: 8,000 junk headers took about 14s. Each\n  candidate's key is now computed once and kept in a per-height set,\n  dropped once nothing is held for the height.\n- For a height the node already holds, the stored block's header or data\n  is now kept until the other half lands, so the block completes inline\n  at the DA height of its second half. Settling deleted the first half,\n  so neither DA height produced an event and the subscriber re-fetched\n  both through catch-up.",
          "timestamp": "2026-12-04T10:01:43Z",
          "tree_id": "0d8ad1559d0972593eff469eb13f5a95dd549c4a",
          "url": "https://github.com/evstack/ev-node/commit/4641cdc0e58ac8d0f0649612237672f39e535ac8"
        },
        "date": 1796380376801,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 903356942,
            "unit": "ns/op\t 4184584 B/op\t   36395 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 903356942,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4184584,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 36395,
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
          "id": "12e3e81b0e615f9d076c73be2197766dc5731588",
          "message": "fix(submitting): post only blocks this node signed after a proposer rotation (#3528)\n\n* fix(submitting): post only blocks this node signed after a proposer rotation\n\nAfter an execution-driven proposer rotation the new proposer's pending\nqueue starts with blocks the old proposer signed. signAndCacheEnvelope\nrefuses to envelope another key's header, so the batch was retried\nforever and nothing new reached DA. DA-only nodes stalled at the\nrotation height.\n\n- Skip leading blocks signed by another key and submit only the run of\n  this node's own blocks.\n- Move the last-submitted cursors up to the DA-included height, so\n  blocks already on DA are not resubmitted.\n- Flush this node's own pending blocks when the submitter stops, bounded\n  to 10s and skipped under raft. A demoted proposer otherwise leaves the\n  rotation block unposted.\n\nThe proposer rotation e2e test now also runs a DA-only full node and\nchecks it follows the new proposer.\n\n* fix(submitting): keep posting own blocks after a proposer is demoted\n\n- The flush on stop submitted one batch of headers and one of data, but\n  each DA submission posts at most one size-limited batch. It now repeats\n  until this node's pending blocks are posted, a submission fails, or the\n  deadline expires.\n- A demoted proposer ran as a sync node without a signer, so blocks the\n  flush did not post were never retried. Promotable nodes without raft now\n  keep their signer when following, and the submission loop keeps posting\n  their own blocks after demotion and across restarts. Raft followers stay\n  without one: they share the leader's key.\n\n* test(submitting): cover the stop flush across runs split by another proposer's blocks\n\n* fix(submitting): flush on stop only for aggregators\n\n- A promotable node keeps its signer in sync mode, so stopping its sync\n  components ran the flush too. That stop is on the promotion path: every\n  start of a promotable proposer and every promotion waited for it, up to\n  10s while DA is slow. The next role's submission loop posts the same\n  blocks, so only an aggregator's submitter flushes now.\n- Log when the flush is skipped because a submission is still running.\n- Order last-submitted cursor updates with their store writes, so a\n  delayed caller cannot persist a lower height over a higher one.",
          "timestamp": "2026-12-04T12:05:23Z",
          "tree_id": "f35f2295413f784dceb4d088fc723d49972ce446",
          "url": "https://github.com/evstack/ev-node/commit/12e3e81b0e615f9d076c73be2197766dc5731588"
        },
        "date": 1796388004998,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 937991500,
            "unit": "ns/op\t 4309948 B/op\t   37479 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 937991500,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4309948,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 37479,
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
          "id": "db306183782cfb60d3141c4dfa0b1912ddc3a89a",
          "message": "fix(da): retry rolled-back inline heights and leave split namespaces to catch-up (#3531)\n\n* fix(da): retry rolled-back inline heights and leave split namespaces to catch-up\n\n- When inline processing failed, the subscriber rolled the claimed height\n  back without waking catch-up. If catch-up had run while the height was\n  claimed, it saw the head reached and stopped, so the height waited for\n  the next blob in the chain's namespaces: indefinitely on an idle chain.\n  The rollback now signals catch-up.\n- With separate header and data namespaces, each subscription event\n  carries one namespace's blobs. A height could be counted as done when\n  its header event completed one block, and the data event for another\n  block at that height was then ignored. Events are now processed inline\n  only when there is one distinct namespace; otherwise catch-up reads\n  every namespace for the height.\n\nCloses #3526\nCloses #3527\n\n* refactor(da): name the subscriber's namespace check for what it tests\n\n* fix(da): wake catch-up for deferred equal-height events\n\n* fix(da): wake catch-up while a height is claimed",
          "timestamp": "2026-12-04T13:44:42Z",
          "tree_id": "97009ae1460202d8a50a4ef4ff2cd4a247120c12",
          "url": "https://github.com/evstack/ev-node/commit/db306183782cfb60d3141c4dfa0b1912ddc3a89a"
        },
        "date": 1796393602069,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 815641397,
            "unit": "ns/op\t 3821908 B/op\t   32792 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 815641397,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 3821908,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 32792,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9a34b8206c463e62dbd8eb9babdda1644b98c51",
          "message": "fix(syncing): avoid retaining committed blocks during DA replay (#3542)\n\n* fix(syncing): avoid retaining committed blocks during DA replay\n\n* fix(syncing): address PR #3542 review with DA follower backpressure and replay cleanup\n\n* fix(syncing): release discarded DA data after PR #3542 review\n\n* fix(syncing): fall back to genesis on unreadable DA metadata after PR #3542 review",
          "timestamp": "2026-12-16T11:05:57Z",
          "tree_id": "37e2e5246fa2518c0b59770c0e30875b38fe11ca",
          "url": "https://github.com/evstack/ev-node/commit/a9a34b8206c463e62dbd8eb9babdda1644b98c51"
        },
        "date": 1797421031823,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 897613614,
            "unit": "ns/op\t 4179652 B/op\t   35970 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 897613614,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4179652,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 35970,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "065d488d5c27db4bf65eaf5ac4082c256985d457",
          "message": "chore: remove rust client crates (#3546)\n\nThe ev-types and ev-client crates have no known users, and keeping them\nrequires Rust CI, a crates.io publish workflow, and generated proto code\nin sync with the Go side.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T13:08:51Z",
          "tree_id": "5c64a488f29803bc63030e6b4f33ded7f51ec2d6",
          "url": "https://github.com/evstack/ev-node/commit/065d488d5c27db4bf65eaf5ac4082c256985d457"
        },
        "date": 1797428281579,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkEvmContractRoundtrip",
            "value": 897302652,
            "unit": "ns/op\t 4242976 B/op\t   36200 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - ns/op",
            "value": 897302652,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - B/op",
            "value": 4242976,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkEvmContractRoundtrip - allocs/op",
            "value": 36200,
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
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "010ab7b725131066a7ff2f8e4d587f5ee946fc3a",
          "message": "fix(p2p): add p2p.announce_addresses to override advertised addresses (#3510)\n\n* feat(p2p): add p2p.announce_addresses to override advertised addresses\n\nNodes running in containers without host networking (or behind NAT)\nadvertised only their loopback/Docker bridge addresses, so remote peers\ncould not dial them. The new option installs a libp2p AddrsFactory that\nreplaces the auto-detected addresses with the configured multiaddrs for\nidentify, the DHT and namespace discovery.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(p2p): reject announce addresses that parse to an empty list\n\nA value made only of separators (e.g. \",\") passed the empty-string guard\nand installed an AddrsFactory returning no addresses, so the node\nadvertised nothing. Also make the test order-independent (libp2p sorts\nthe factory output), align the p2p README table and link the PR in the\nchangelog.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T13:27:14Z",
          "tree_id": "96b8a91e956c5eca9343594e59811b7e864ec898",
          "url": "https://github.com/evstack/ev-node/commit/010ab7b725131066a7ff2f8e4d587f5ee946fc3a"
        },
        "date": 1795614994570,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 25606,
            "unit": "ns/op\t    5093 B/op\t      51 allocs/op",
            "extra": "47730 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 25606,
            "unit": "ns/op",
            "extra": "47730 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 5093,
            "unit": "B/op",
            "extra": "47730 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "47730 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 26076,
            "unit": "ns/op\t    5280 B/op\t      55 allocs/op",
            "extra": "47671 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 26076,
            "unit": "ns/op",
            "extra": "47671 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5280,
            "unit": "B/op",
            "extra": "47671 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "47671 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 30879,
            "unit": "ns/op\t   10124 B/op\t      55 allocs/op",
            "extra": "37707 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 30879,
            "unit": "ns/op",
            "extra": "37707 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10124,
            "unit": "B/op",
            "extra": "37707 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "37707 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8626b1094d670805387d258534fb5113cd0c006",
          "message": "ci: automate releases on semver tags (#3518)\n\n* Froze CHANGELOG.md: replaced the [Unreleased] block (#3510) with a note\n\n* Added optional boolean input `latest` (default false) to docker-build-pu\n\n* Added cliff.toml at the repo root as specified; verified with git-cliff\n\n* Removed the orphaned [Unreleased] link reference definition (and precedi\n\n* Added .github/workflows/release.yml: a release workflow triggered by v*.\n\n* Deleted .github/workflows/release-github.yml and .github/workflows/relea\n\n* Rewrote RELEASE.md around a tag-driven 'Cutting a Release' flow with PR-\n\n* RELEASE.md: keep the apps/* replace directives so images built from the\n\n* Verified release flow (actionlint, git-cliff v1.2.3..v1.3.0 and v1.0.0..\n\n* Removed the stray NOTES.md dry-run artifact from the repo root.\n\n* Fixed all 5 findings: added v1.4.0/v1.4.1 CHANGELOG sections and moved t",
          "timestamp": "2026-11-26T15:40:19Z",
          "tree_id": "530db3fac7925fec1363b2cdb47303c35f758580",
          "url": "https://github.com/evstack/ev-node/commit/e8626b1094d670805387d258534fb5113cd0c006"
        },
        "date": 1795709505869,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 37396,
            "unit": "ns/op\t   10240 B/op\t      55 allocs/op",
            "extra": "32092 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 37396,
            "unit": "ns/op",
            "extra": "32092 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10240,
            "unit": "B/op",
            "extra": "32092 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "32092 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 31339,
            "unit": "ns/op\t    4754 B/op\t      51 allocs/op",
            "extra": "38245 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 31339,
            "unit": "ns/op",
            "extra": "38245 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4754,
            "unit": "B/op",
            "extra": "38245 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "38245 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 31807,
            "unit": "ns/op\t    4948 B/op\t      55 allocs/op",
            "extra": "38121 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 31807,
            "unit": "ns/op",
            "extra": "38121 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 4948,
            "unit": "B/op",
            "extra": "38121 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "38121 times\n4 procs"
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
          "id": "4641cdc0e58ac8d0f0649612237672f39e535ac8",
          "message": "fix(syncing): authenticate DA blobs before acting on them (#3525)\n\n* fix(syncing): authenticate DA blobs before acting on them\n\nThe DA retriever marked every decoded blob as DA included and let the\nfirst header or data blob for a height take that height's slot, before\nchecking who signed it. Blobs from any key could stall DA sync or mark a\nheight as DA included.\n\nDecoded blobs are now candidates only. For heights the node already\nholds, only blobs matching the stored block are marked. For future\nheights, a header is emitted once it is signed by the expected proposer\nand has the data it commits to, and DA inclusion is marked at that point.\n\n* test(e2e): cover DA blobs posted by a non-sequencer key\n\n* test: rename DA outsider tests to unexpected-signer naming\n\nRenames the e2e file to da_blob_sync_e2e_test.go and the tests and helpers\ncovering DA blobs signed by a key other than the expected proposer. No\nbehaviour change.\n\n* fix(syncing): require DA data to be signed by the header's proposer\n\ndataFor fell back to data signed by any key when the proposer's copy had\nnot arrived. types.Validate and the DA commitment do not cover\nLastDataHash, so a copy of a block's transactions re-signed with a forged\nLastDataHash could be stored by a DA-only node. Its stored data hash then\ndiverges from the canonical one, breaking P2P data sync at the next height.\n\nOnly accept data signed by the header's proposer. Headers already have to\ncome from that key, so this adds no new constraint on honest submitters.\n\n* refactor(syncing): drop unused genesis parameter from assertValidSignedData\n\nThe proposer is checked against the signer key when data is matched to a\nheader, not here, so the parameter only suggested a check that is not made.\n\n* test(syncing): cover a rotated proposer's header arriving before the rotation\n\nA DA-only node catching up can see the new proposer's header while it still\npredicts the old one. The header must be held as a candidate and emitted\nonce the rotation is applied, not dropped.\n\n* fix(syncing): address review findings on held DA candidates\n\n- Events carry the DA height the block was posted at, not the height it\n  was released at. A block held for a rotation was otherwise checked for\n  forced inclusion against the wrong DA height.\n- Held candidates are re-matched at DA heights with no blobs, so a\n  rotated proposer's block is released on an idle chain.\n- Heights the node already holds only mark data DA included when it is\n  signed by the stored block's proposer.\n- Headers whose Signer.Address does not match their key are dropped on\n  decode, so they cannot be deduplicated against the real header.\n- Fix lint findings in the retriever and its tests.\n\n* fix(syncing): address CodeRabbit review on DA candidate handling\n\n- An inline subscription event counts as done only if a block completed\n  at that DA height. Blocks released from earlier heights are still\n  delivered, but no longer let the subscriber skip the other namespace\n  of a split height.\n- Read the expected proposer before checking whether a height is synced,\n  so a block committed between the two reads cannot fall back to the\n  genesis proposer.\n- The DA inclusion e2e test fails on metadata read errors instead of\n  treating them as \"not included\", and its comment describes the\n  settlement path it covers.\n\n* fix(syncing): release held DA blocks when a proposer rotation is applied\n\nBlocks from a rotated proposer that land on DA before the rotation is\napplied are held by the retriever. They were only rechecked when the\nretriever processed another DA height. In subscription mode the follower\nonly sees heights with blobs in the chain's namespaces, so after\ncatch-up a held block waited for the next blob, indefinitely on an idle\nchain.\n\nWhen applying a block changes the next proposer, the syncer now asks the\nretriever for held blocks that have become valid and pipes them in.\n\n* fix(submitting): count DA inclusion only for the stored block's markers\n\nThe retriever marks a future height DA included when its header and data\ncome from the proposer the node expects. Before a rotation is applied\nthat is still the old proposer, so a block it signs for a later height\nleaves markers behind. The DA inclusion loop looked markers up by height\nonly, so it could count a height as DA included from those markers when\nthe accepted proposer's header or data was not on DA.\n\nIsHeightDAIncluded and setNodeHeightToDAHeight now take the stored\nheader and accept a height only when its markers are for that block's\nheader hash and data commitment. Placeholders restored from the store\nafter a restart still count, since their hash is not known.\n\nAlso keep handing off released held blocks when PipeEvent fails on\nshutdown; it keeps each one as pending.\n\n* fix(syncing): dedup DA candidates in constant time and pair split synced blocks\n\n- Held header and data candidates were deduplicated by comparing each new\n  blob with every one held at its height, hashing both headers each time,\n  under the retriever lock. Anyone can post many distinct blobs for one\n  height, so this was quadratic: 8,000 junk headers took about 14s. Each\n  candidate's key is now computed once and kept in a per-height set,\n  dropped once nothing is held for the height.\n- For a height the node already holds, the stored block's header or data\n  is now kept until the other half lands, so the block completes inline\n  at the DA height of its second half. Settling deleted the first half,\n  so neither DA height produced an event and the subscriber re-fetched\n  both through catch-up.",
          "timestamp": "2026-12-04T10:01:43Z",
          "tree_id": "0d8ad1559d0972593eff469eb13f5a95dd549c4a",
          "url": "https://github.com/evstack/ev-node/commit/4641cdc0e58ac8d0f0649612237672f39e535ac8"
        },
        "date": 1796380383529,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 29815,
            "unit": "ns/op\t   10086 B/op\t      55 allocs/op",
            "extra": "39952 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 29815,
            "unit": "ns/op",
            "extra": "39952 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10086,
            "unit": "B/op",
            "extra": "39952 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "39952 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 25365,
            "unit": "ns/op\t    5099 B/op\t      51 allocs/op",
            "extra": "48409 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 25365,
            "unit": "ns/op",
            "extra": "48409 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 5099,
            "unit": "B/op",
            "extra": "48409 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "48409 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 25587,
            "unit": "ns/op\t    5286 B/op\t      55 allocs/op",
            "extra": "47708 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 25587,
            "unit": "ns/op",
            "extra": "47708 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5286,
            "unit": "B/op",
            "extra": "47708 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "47708 times\n4 procs"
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
          "id": "12e3e81b0e615f9d076c73be2197766dc5731588",
          "message": "fix(submitting): post only blocks this node signed after a proposer rotation (#3528)\n\n* fix(submitting): post only blocks this node signed after a proposer rotation\n\nAfter an execution-driven proposer rotation the new proposer's pending\nqueue starts with blocks the old proposer signed. signAndCacheEnvelope\nrefuses to envelope another key's header, so the batch was retried\nforever and nothing new reached DA. DA-only nodes stalled at the\nrotation height.\n\n- Skip leading blocks signed by another key and submit only the run of\n  this node's own blocks.\n- Move the last-submitted cursors up to the DA-included height, so\n  blocks already on DA are not resubmitted.\n- Flush this node's own pending blocks when the submitter stops, bounded\n  to 10s and skipped under raft. A demoted proposer otherwise leaves the\n  rotation block unposted.\n\nThe proposer rotation e2e test now also runs a DA-only full node and\nchecks it follows the new proposer.\n\n* fix(submitting): keep posting own blocks after a proposer is demoted\n\n- The flush on stop submitted one batch of headers and one of data, but\n  each DA submission posts at most one size-limited batch. It now repeats\n  until this node's pending blocks are posted, a submission fails, or the\n  deadline expires.\n- A demoted proposer ran as a sync node without a signer, so blocks the\n  flush did not post were never retried. Promotable nodes without raft now\n  keep their signer when following, and the submission loop keeps posting\n  their own blocks after demotion and across restarts. Raft followers stay\n  without one: they share the leader's key.\n\n* test(submitting): cover the stop flush across runs split by another proposer's blocks\n\n* fix(submitting): flush on stop only for aggregators\n\n- A promotable node keeps its signer in sync mode, so stopping its sync\n  components ran the flush too. That stop is on the promotion path: every\n  start of a promotable proposer and every promotion waited for it, up to\n  10s while DA is slow. The next role's submission loop posts the same\n  blocks, so only an aggregator's submitter flushes now.\n- Log when the flush is skipped because a submission is still running.\n- Order last-submitted cursor updates with their store writes, so a\n  delayed caller cannot persist a lower height over a higher one.",
          "timestamp": "2026-12-04T12:05:23Z",
          "tree_id": "f35f2295413f784dceb4d088fc723d49972ce446",
          "url": "https://github.com/evstack/ev-node/commit/12e3e81b0e615f9d076c73be2197766dc5731588"
        },
        "date": 1796388011613,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 37165,
            "unit": "ns/op\t    4889 B/op\t      51 allocs/op",
            "extra": "31694 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 37165,
            "unit": "ns/op",
            "extra": "31694 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4889,
            "unit": "B/op",
            "extra": "31694 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "31694 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 37548,
            "unit": "ns/op\t    5071 B/op\t      55 allocs/op",
            "extra": "32132 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 37548,
            "unit": "ns/op",
            "extra": "32132 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5071,
            "unit": "B/op",
            "extra": "32132 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "32132 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 43861,
            "unit": "ns/op\t   10387 B/op\t      55 allocs/op",
            "extra": "27039 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 43861,
            "unit": "ns/op",
            "extra": "27039 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10387,
            "unit": "B/op",
            "extra": "27039 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "27039 times\n4 procs"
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
          "id": "db306183782cfb60d3141c4dfa0b1912ddc3a89a",
          "message": "fix(da): retry rolled-back inline heights and leave split namespaces to catch-up (#3531)\n\n* fix(da): retry rolled-back inline heights and leave split namespaces to catch-up\n\n- When inline processing failed, the subscriber rolled the claimed height\n  back without waking catch-up. If catch-up had run while the height was\n  claimed, it saw the head reached and stopped, so the height waited for\n  the next blob in the chain's namespaces: indefinitely on an idle chain.\n  The rollback now signals catch-up.\n- With separate header and data namespaces, each subscription event\n  carries one namespace's blobs. A height could be counted as done when\n  its header event completed one block, and the data event for another\n  block at that height was then ignored. Events are now processed inline\n  only when there is one distinct namespace; otherwise catch-up reads\n  every namespace for the height.\n\nCloses #3526\nCloses #3527\n\n* refactor(da): name the subscriber's namespace check for what it tests\n\n* fix(da): wake catch-up for deferred equal-height events\n\n* fix(da): wake catch-up while a height is claimed",
          "timestamp": "2026-12-04T13:44:42Z",
          "tree_id": "97009ae1460202d8a50a4ef4ff2cd4a247120c12",
          "url": "https://github.com/evstack/ev-node/commit/db306183782cfb60d3141c4dfa0b1912ddc3a89a"
        },
        "date": 1796393609832,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 31871,
            "unit": "ns/op\t    4770 B/op\t      51 allocs/op",
            "extra": "37321 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 31871,
            "unit": "ns/op",
            "extra": "37321 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4770,
            "unit": "B/op",
            "extra": "37321 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "37321 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 32409,
            "unit": "ns/op\t    4968 B/op\t      55 allocs/op",
            "extra": "36986 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 32409,
            "unit": "ns/op",
            "extra": "36986 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 4968,
            "unit": "B/op",
            "extra": "36986 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "36986 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 38189,
            "unit": "ns/op\t   10256 B/op\t      55 allocs/op",
            "extra": "31468 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 38189,
            "unit": "ns/op",
            "extra": "31468 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10256,
            "unit": "B/op",
            "extra": "31468 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "31468 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9a34b8206c463e62dbd8eb9babdda1644b98c51",
          "message": "fix(syncing): avoid retaining committed blocks during DA replay (#3542)\n\n* fix(syncing): avoid retaining committed blocks during DA replay\n\n* fix(syncing): address PR #3542 review with DA follower backpressure and replay cleanup\n\n* fix(syncing): release discarded DA data after PR #3542 review\n\n* fix(syncing): fall back to genesis on unreadable DA metadata after PR #3542 review",
          "timestamp": "2026-12-16T11:05:57Z",
          "tree_id": "37e2e5246fa2518c0b59770c0e30875b38fe11ca",
          "url": "https://github.com/evstack/ev-node/commit/a9a34b8206c463e62dbd8eb9babdda1644b98c51"
        },
        "date": 1797421037986,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 37291,
            "unit": "ns/op\t    4877 B/op\t      51 allocs/op",
            "extra": "32218 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 37291,
            "unit": "ns/op",
            "extra": "32218 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 4877,
            "unit": "B/op",
            "extra": "32218 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "32218 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 37324,
            "unit": "ns/op\t    5058 B/op\t      55 allocs/op",
            "extra": "32660 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 37324,
            "unit": "ns/op",
            "extra": "32660 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5058,
            "unit": "B/op",
            "extra": "32660 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "32660 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 44255,
            "unit": "ns/op\t   10377 B/op\t      55 allocs/op",
            "extra": "27337 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 44255,
            "unit": "ns/op",
            "extra": "27337 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10377,
            "unit": "B/op",
            "extra": "27337 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "27337 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "27022259+auricom@users.noreply.github.com",
            "name": "auricom",
            "username": "auricom"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "065d488d5c27db4bf65eaf5ac4082c256985d457",
          "message": "chore: remove rust client crates (#3546)\n\nThe ev-types and ev-client crates have no known users, and keeping them\nrequires Rust CI, a crates.io publish workflow, and generated proto code\nin sync with the Go side.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T13:08:51Z",
          "tree_id": "5c64a488f29803bc63030e6b4f33ded7f51ec2d6",
          "url": "https://github.com/evstack/ev-node/commit/065d488d5c27db4bf65eaf5ac4082c256985d457"
        },
        "date": 1797428288836,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkProduceBlock/empty_batch",
            "value": 25320,
            "unit": "ns/op\t    5091 B/op\t      51 allocs/op",
            "extra": "47940 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - ns/op",
            "value": 25320,
            "unit": "ns/op",
            "extra": "47940 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - B/op",
            "value": 5091,
            "unit": "B/op",
            "extra": "47940 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/empty_batch - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "47940 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx",
            "value": 25588,
            "unit": "ns/op\t    5245 B/op\t      55 allocs/op",
            "extra": "47347 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - ns/op",
            "value": 25588,
            "unit": "ns/op",
            "extra": "47347 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - B/op",
            "value": 5245,
            "unit": "B/op",
            "extra": "47347 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/single_tx - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "47347 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs",
            "value": 29921,
            "unit": "ns/op\t   10087 B/op\t      55 allocs/op",
            "extra": "39931 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - ns/op",
            "value": 29921,
            "unit": "ns/op",
            "extra": "39931 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - B/op",
            "value": 10087,
            "unit": "B/op",
            "extra": "39931 times\n4 procs"
          },
          {
            "name": "BenchmarkProduceBlock/100_txs - allocs/op",
            "value": 55,
            "unit": "allocs/op",
            "extra": "39931 times\n4 procs"
          }
        ]
      }
    ]
  }
}