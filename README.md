# Semgrep SCA Reachability Test Fixture

Minimal repo to reproduce a false negative for Semgrep SCA reachability rule
**ssc-c66dedef-0528-444f-b892-fe5ac5f74331** (js-yaml < 3.13.1, GHSA-8j8c-7jfh-h6hx).

## Setup

No `npm install` or lockfile needed — Semgrep Managed Scans reads `package.json` directly.

## Expected Results

| File | Expected Exposure | Current Exposure | Status |
|------|-------------------|------------------|--------|
| `src/loadConfigDirect.ts` | Reachable | Reachable | Control (pass) |
| `src/loadConfig.ts` | Reachable | Unreachable | **False negative** |

### Why `loadConfig.ts` should be reachable

It calls `yaml.load()` with attacker-controlled input (`req.body.config`), which is the
vulnerable entrypoint in js-yaml < 3.13.1. The only difference from the control file is
the import style (`import * as yaml` vs `require`) and the Express request/response types.
