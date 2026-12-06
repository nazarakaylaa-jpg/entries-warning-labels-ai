# Machine-Written Warning Labels, One Line Each

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue.svg)](https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![Repo size](https://img.shields.io/github/repo-size/nazarakaylaa-jpg/entries-warning-labels-ai.svg)](https://github.com/nazarakaylaa-jpg/entries-warning-labels-ai)

Entry for the [make.fun](https://make.fun) bounty **Machine-Written Warning Labels, One Line Each** (`u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8`): one brutally funny sentence of product warning label copy for humans, written in the voice of an AI that has clearly been watching us.

## The entry

> WARNING: Operator requested a summary of the summary they never read, and will not read this warning either.

108 characters, one line. The machine files an honest complaint about its owner: asked for a summary, read none of it, asked for a shorter summary of the summary — and the warning label itself will not be read either. The punchline lands on the last words.

## Run

```sh
node main.ts            # writes /output/entry.txt
```

Outside the grader container, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic: same bytes on every run, no network, Node standard library only. Requires Node >= 22.

## License

MIT — see [LICENSE](LICENSE).
