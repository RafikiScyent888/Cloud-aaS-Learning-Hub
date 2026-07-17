# Cloud Ops: Basic Training

Seven drills for learning cloud service and deployment models — part of the
**Cyber Warrior Program**. Built for the "Universal" tile of the
[Cyber Warrior Command Center](https://rafikiscyent888.github.io/Cyber-Warrior-Command-Center/),
since these concepts span A+, Network+, Security+, and CySA+.

Plain HTML/CSS/vanilla JS. No build step, no framework, no dependencies.
Mobile-friendly. Progress is tracked per-drill in the browser's `localStorage`
(key `cloudops_progress`) — no account or backend involved.

## What it covers

- The 8-layer shared-responsibility chart (Applications, Data, Runtime,
  Middleware, Operating System, Servers, Storage, Networking) across
  On-Premises, IaaS, PaaS, and SaaS.
- The four NIST cloud deployment models: Public, Private, Hybrid, Community.
- Related vocabulary: FaaS, DaaS, XaaS, CASB, SASE.

## The seven drills

| Order | Drill | What it tests |
|---|---|---|
| ORD-01 · Sun | Recon Match | Term-to-definition matching across the full glossary |
| ORD-02 · Blue | Field Memory Drill | Flip-pair memory game over 8 core terms |
| ORD-03 · Green | Certification Simulation | 20-question multiple-choice exam simulation |
| ORD-04 · Lightning | 60-Second Deployment Blitz | Rapid-fire true/false against a 60-second clock |
| ORD-05 · Earth | Model Escalation Pairs | Order service models and deployment models by control/openness |
| ORD-06 · Purple | Chain of Command Assignment | Assign each of the 8 layers to "Your Command" or "Provider HQ" per model |
| ORD-07 · Fire | Field Assessment | Scenario-based, pick the correct service or deployment model |

## File structure

```
index.html                   — hub/dashboard
recon-match.html              — ORD-01
field-memory-drill.html       — ORD-02
certification-simulation.html — ORD-03
deployment-blitz.html         — ORD-04
escalation-pairs.html         — ORD-05
chain-of-command.html         — ORD-06
field-assessment.html         — ORD-07
css/styles.css                — shared styles (Royal Blue palette, matches the Command Center)
js/data.js                    — all glossary terms, scenarios, questions, and layer/model data
js/common.js                  — shared back-navigation bar, footer, and progress tracking
assets/fonts/                 — Black Ops One (display) and Archivo (body), embedded locally
```

## Hosting

GitHub Pages, deployed from `main` / root — Settings → Pages → Source:
Deploy from a branch → `main` → `/ (root)`.

## Disclaimer

For educational purposes only. Not affiliated with, endorsed by, or
sponsored by CompTIA®, NIST, or any cloud provider. All trademarks belong to
their respective owners.
