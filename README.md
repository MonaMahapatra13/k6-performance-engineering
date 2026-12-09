# k6 Performance Engineering

A learning project on performance testing with [k6](https://k6.io), run against the public demo site https://quickpizza.grafana.com.

## Setup

```bash
brew install k6
git clone <this-repo-url>
cd k6-performance-engineering
```

## Scenarios

| Script | Purpose | Load profile | Thresholds |
|--------|---------|--------------|------------|
| `scripts/smoke.js` | Sanity check that the target works | 1 VU, 30s | errors < 1%, p95 < 800ms |
| `scripts/load.js` | Typical expected traffic | ramp to 10 VUs, hold 1m, ramp down | errors < 1%, p95 < 1000ms |
| `scripts/stress.js` | Find where performance degrades | steps 10 → 25 → 50 VUs | errors < 5%, p95 < 1500ms |

## Running

```bash
k6 run scripts/smoke.js
k6 run scripts/load.js
k6 run scripts/stress.js
```

## Results

Results from my runs will be added here as I complete them.

## What I'm learning

- Thresholds turn a test into a pass/fail check, which is what makes it usable in CI.
- Stages let one script model ramp-up, steady state, and ramp-down.
- Smoke, load, and stress tests answer different questions, so they use different profiles.
