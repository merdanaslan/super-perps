# Educational source readiness — 0.1.0

Updated 3 December 2026. This project is shared as source for local development,
learning and forks. There is no maintained hosted demo or planned first-party
Vercel launch. Localhost still connects to Solana mainnet when trading is configured.

## Current status

- **Code/build checks pass; the dependency audit remains failing.** The current
  audit reports 10 high-severity dependency entries from one transitive Zod
  advisory. No critical, moderate or low entries are reported. See
  [release findings](release-findings.md) for the dependency path and exposure review.
- The affected Zod version remains installed through Privy's disabled
  WalletConnect integration. It was absent from both reviewed browser builds
  and the server import path. This observation is specific to this configuration;
  it is not a patch or a guarantee about forks that enable other connectors.
- The maintainer reported that the latest physical-phone test worked, including
  the UI adjustments made on 3 December. That test predates the subsequent
  dependency maintenance update. The update passed 495 automated tests, both
  production build variants and public/unsigned transaction probes; it has not
  been retested with a funded wallet on a physical phone.
- The source is suitable to share as an experimental educational reference with
  these limitations disclosed. It has not received an independent security audit.

## What was reviewed

- Clone/startup instructions, public configuration, localhost/mainnet behavior,
  licensing, optional phone testing and hosting boundaries.
- TypeScript, repository hygiene, tests, dependency-tree validity, compiled server
  imports, public-only and placeholder-provider builds, and generated notices.
- Public Git history, published screenshots, source and build output for project
  credentials and private configuration. No matches were found in the reviewed
  material; the scope and limits are in [release findings](release-findings.md).
- The repository link and spacing in About, Phoenix stock categories, and the
  fixed-center withdrawal arrow. Layout checks used sample wallet data at 320px,
  390px and 637px widths; these browser checks are not wallet execution tests.
- Public documentation now excludes the maintainer's video plans, generation
  prompts and early UI/implementation notes. Local copies are ignored by Git.
  Removing tracked files from the current tree does not erase their older commits.

## Run the checks

Use Node 24 and the committed lockfile:

```sh
npm ci
npm ls --all
npm run check
npm run licenses:check
npm run build
npm run audit:release
```

`npm run release:check` combines the source, license, build and dependency gates.
It currently exits nonzero because of the known audit finding. GitHub runs the
quality job and dependency-audit job separately on every push and pull request.
A red audit result on another commit can be the same unresolved advisory, not a
new vulnerability introduced by that change. Historical failed runs retain the
result recorded at the time.

Do not use a forced downgrade or an incompatible major-version override just to
make the audit green. Prefer a compatible upstream fix, then repeat the checks
and update the dependency notices and findings.

## Before using a configured fork

Public market browsing needs no credentials. For login and transactions, configure
your own providers using [configuration](configuration.md) and
[wallet setup](wallet-setup.md), then follow the [phone-testing guide](pwa-testing.md).

Verify the behavior that matters to your fork, especially wallet recovery,
receive/deposit/withdraw, order placement/cancellation, native TP/SL and interrupted
or ambiguous submissions. Automated tests use mocks or ephemeral keys. Android
acceptance, every recovery scenario and native-trigger outcomes are not established
by the maintainer's general phone-test report.

Hosting is optional. Before making a fork a public trading service, reassess the
open advisory, provider restrictions/limits, third-party terms, access controls
and recovery behavior in that deployment. The included adapters do not establish
production security. See [hosting](deployment.md) and [security](../SECURITY.md).

## Earlier technical evidence

Dated research, unsigned probes and verification records remain available through
[the documentation index](README.md#research-and-historical-evidence). Their audit
counts, SDK versions and deployment plans describe earlier checkpoints and are
not the current status above.
