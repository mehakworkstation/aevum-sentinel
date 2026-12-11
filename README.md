# AEVUM SENTINEL

<p align="center">
  <img src="public/sentinel-brand.png" alt="Aevum Sentinel" width="100%">
</p>


### MONEY MOVES. TRUST MOVES FIRST.

**An intelligent payment firewall for humans and autonomous AI agents.**

[![Live Application](https://img.shields.io/badge/Live-Application-C4EF40?style=for-the-badge)](https://aevum-sentinel.vercel.app/)
[![Dashboard](https://img.shields.io/badge/Launch-Dashboard-111111?style=for-the-badge)](https://aevum-sentinel.vercel.app/dashboard)
[![Network](https://img.shields.io/badge/Network-Aevum_Testnet-BAE6FD?style=for-the-badge)](https://qday.io/)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Solidity](https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity)
![Gemini](https://img.shields.io/badge/Google-Gemini-4285F4?style=flat-square)
![Redis](https://img.shields.io/badge/Redis-Upstash-DC382D?style=flat-square&logo=redis)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel)

Built for the **QDay Aevum Builder Challenge #1**.

---

## The Problem

AI agents are increasingly capable of initiating financial transactions. However, intelligence alone does not guarantee financial safety.

An autonomous payment system can encounter:

- Unauthorized spending.
- Recipient substitution.
- Duplicate invoices.
- Prompt injection and malicious instructions.
- Excessive payment amounts.
- Compromised agent permissions.
- Missing human oversight.

Traditional payment interfaces focus on executing transactions.

**Aevum Sentinel focuses on whether those transactions should happen in the first place.**

## The Solution

Aevum Sentinel combines natural language intelligence, deterministic risk evaluation, human authorization and smart contract enforcement into a unified payment security workspace.

Gemini interprets payment instructions. Sentinel evaluates security policies. Humans retain control over wallet authorization. Smart contracts independently enforce settlement restrictions.

**AI proposes. Humans authorize. Smart contracts enforce.**

## Live Application

| Resource | Link |
|---|---|
| Landing page | [Visit Sentinel](https://aevum-sentinel.vercel.app/) |
| Operating dashboard | [Launch Control Center](https://aevum-sentinel.vercel.app/dashboard) |
| Source code | [GitHub Repository](https://github.com/mehakworkstation/aevum-sentinel) |


## Product Showcase

### The Sentinel Experience

![Aevum Sentinel Landing Page](screenshots/landing.png)

### Operating Dashboard

![Sentinel Control Center](screenshots/overview.png)

### Intelligent Payment Security

| Policy Passed | Human Review Required |
|---|---|
| ![Policy Passed](screenshots/copilot.png) | ![Review Required](screenshots/copilot-review.png) |

| Payment Blocked | Attack Laboratory |
|---|---|
| ![Payment Blocked](screenshots/copilot-blocked.png) | ![Attack Laboratory](screenshots/attack-lab.png) |

These screenshots demonstrate the live application and its demonstration security policies. No real funds are transferred.

---

## System Architecture

```mermaid
flowchart TD
    A[Human or AI Payment Instruction] --> B[Sentinel Dashboard]
    B --> C[API Security Gateway]
    C --> D[Upstash Redis Rate Limiter]
    D --> E[Gemini Instruction Extraction]
    E --> F[Deterministic Risk Engine]
    F --> G[Demonstration Policy Decision]
    G --> H[Human Review of Explicit Payment Draft]
    H --> I[Live Vault Simulation]
    I --> J[Wallet Authorization]
    J --> K[SentinelVault Smart Contract]
    K --> L[Aevum Testnet Settlement]
    K --> M[Transaction Receipt]
```

The demonstration policy is separate from live contract policy. A demonstration approval is not permission to transfer funds.

Public testnet settlement is designed into the application but remains unverified pending testnet funding.

## Product Features

### Sentinel Copilot

Natural language payment interpretation powered by Gemini 3.5 Flash Lite.

- Structured payment extraction.
- Amount, recipient and invoice validation.
- Explainable security findings.
- Explicit payment draft preparation.
- Human review before wallet interaction.
- Sample supplier address protection.

### Payment Inspector

A deterministic security engine evaluates payment requests against demonstration policies and returns one of three decisions:

| Decision | Meaning |
|---|---|
| ALLOW | No demonstration policy violations detected |
| REVIEW | Human review required |
| BLOCK | Security policy violation detected |

These decisions do not independently authorize blockchain payments.

### Attack Laboratory

An interactive environment for exploring payment security scenarios:

- Routine invoice.
- Recipient substitution.
- Duplicate invoice.
- Overspending.
- Agent escalation.
- Expired payment request.

### Payment Vault

A Solidity-based payment firewall with independent on-chain enforcement.

- Authorized agent management.
- Recipient allowlisting.
- Individual payment limits.
- Daily spending limits.
- Agent review thresholds.
- Duplicate invoice prevention.
- Payment expiration.
- Emergency pause.
- Owner-controlled recovery while paused.

### Operating Dashboard

A dedicated workspace containing:

- Security overview.
- Payment Inspector.
- Sentinel Copilot.
- Attack Laboratory.
- Wallet management.
- Vault and policy controls.
- Inspection history and JSON export.

Inspection history is stored locally in the browser. It is not a tamper-proof blockchain audit log.

## Security Architecture

Sentinel uses multiple independent layers of protection.

```mermaid
flowchart LR
    A[Untrusted Input] --> B[Request Validation]
    B --> C[Distributed Rate Limiting]
    C --> D[AI Extraction]
    D --> E[Schema Validation]
    E --> F[Risk Evaluation]
    F --> G[Human Confirmation]
    G --> H[Wallet Signature]
    H --> I[Contract Enforcement]
```

### Distributed API Protection

Upstash Redis provides shared request counters using atomic Redis operations.

| Protection | Configured Limit |
|---|---|
| Copilot per client | 8 requests/minute |
| Copilot global | 30 requests/minute |
| Copilot daily | 500 requests/day |
| Inspector per client | 30 requests/minute |
| Inspector global | 120 requests/minute |
| Inspector daily | 3,000 requests/day |
| Maximum request body | 4 KB |
| Maximum AI instruction | 500 characters |

Additional controls include cross-origin checks, structured request validation, server-side credential storage and fail-closed behavior when Redis is unavailable.

The limiter uses fixed time windows, which may permit bursts around window boundaries.

### Smart Contract Enforcement

| Threat | Enforcement |
|---|---|
| Duplicate payment | Invoice identifier tracking |
| Unauthorized recipient | Recipient allowlist |
| Unauthorized agent | Agent permissions |
| Excessive payment | Per-payment limit |
| Budget exhaustion | Daily spending limit |
| Expired request | Deadline validation |
| High-value agent payment | Owner involvement required |
| Emergency incident | Payment pause |
| Reentrancy | OpenZeppelin ReentrancyGuard |

AI does not possess wallet private keys and cannot independently sign transactions.

## Verified Technical Results

| Test Category | Result |
|---|---|
| Risk engine tests | 10/10 passed |
| Instruction-processing tests | 8/8 passed |
| Smart contract test suite | 13/13 passed, including parent test |
| Manual AI security scenarios | 6/6 passed |
| Local blockchain demonstration | 7/7 passed |
| Production build | Passed |
| Public Gemini integration | Verified |

These results were collected across development stages and include overlapping security scenarios. They are not an independent security audit.

### Distributed Rate-Limit Verification

A local production-server test submitted 32 consecutive Inspector requests.

| Result | Count |
|---|---:|
| Successful requests â€” HTTP 200 | 30 |
| Rate-limited requests â€” HTTP 429 | 2 |
| Total requests | 32 |

The configured Inspector limit was successfully enforced during this test.

### Local Blockchain Settlement

A dedicated demonstration executes actual transactions on an isolated Ganache blockchain using mock stablecoins.

| Demonstration | Result |
|---|---|
| Authorized payment | Settled |
| Duplicate invoice | Reverted |
| Unauthorized recipient | Reverted |
| Unauthorized agent | Reverted |
| Excessive payment | Reverted |
| Agent review threshold | Enforced |
| Emergency pause | Enforced |

Successful settlement evidence:

- Recipient balance before: 0 mock USD.
- Recipient balance after: 100 mock USD.
- Settlement gas used: 120,392.
- Successful local transaction hash:

```text
0x603160487ae2ef0d29259ad8b2978a86e4be981043b9458dfe9918a887e2dcd5
```

This transaction was executed locally. It is not a public Aevum Testnet transaction.

## User Experience

Sentinel combines financial security with an original interactive visual identity.

- Boldonse typography.
- Scroll-driven Sticky Deck Stacking.
- Portal Curtain Reveal.
- Pointer-responsive gravitational dollar animation.
- Animated typography and buttons.
- Interactive sound controls.
- Custom AS branding.
- Separate operational dashboard.

The interface is designed to make complex payment security concepts understandable without sacrificing technical transparency.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Custom CSS |
| AI | Google Gemini |
| API | Next.js Route Handlers |
| Validation | Zod |
| Distributed protection | Upstash Redis |
| Blockchain integration | Viem |
| Smart contracts | Solidity |
| Contract security | OpenZeppelin |
| Local blockchain testing | Ganache, Ethers.js |
| Deployment | Vercel |
| Target network | QDay Aevum Testnet |
| Target stablecoin | tUSD8 |

## Getting Started

### Prerequisites

- Node.js with support for the project's TypeScript tests.
- npm.
- Git.
- Gemini API credentials.
- Upstash Redis database.
- MetaMask for testnet wallet operations.

### Installation

```bash
git clone https://github.com/mehakworkstation/aevum-sentinel.git
cd aevum-sentinel
npm install
```

### Environment Variables

Create a `.env.local` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_write_token
```

Never commit environment files, API credentials, wallet private keys or recovery phrases.

### Start Development Server

```bash
npm run dev
```

Open:

- http://localhost:3000
- http://localhost:3000/dashboard

### Production Build

```bash
npm run build
npm run start
```

## Reproduce the Tests

### Backend Regression Tests

```bash
node --test src/lib/risk.test.mjs src/lib/copilot.test.mjs
```

### Smart Contract Tests

```bash
cd sentinel-contracts
npm install
npm test
```

### Blockchain Demonstration

From the `sentinel-contracts` directory:

```bash
node demo.mjs
```

The demonstration generates local transaction receipts, verifies token balances and checks that unauthorized transactions revert.

## Aevum Network Configuration

| Parameter | Value |
|---|---|
| Network | QDay Aevum Testnet |
| Chain ID | 44005 |
| Native gas token | tQDAY |
| Stablecoin | tUSD8 |
| RPC | https://rpc-test.qday.info |
| Explorer | https://explorer-test.qday.info |

Live deployment and settlement require testnet gas and stablecoin funding.

## Project Structure

```text
aevum-sentinel/
â”œâ”€â”€ public/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”œâ”€â”€ api/
â”‚   â”‚   â”‚   â”œâ”€â”€ copilot/
â”‚   â”‚   â”‚   â””â”€â”€ inspect/
â”‚   â”‚   â”œâ”€â”€ dashboard/
â”‚   â”‚   â”œâ”€â”€ copilot-panel.tsx
â”‚   â”‚   â”œâ”€â”€ wallet-panel.tsx
â”‚   â”‚   â”œâ”€â”€ vault-panel.tsx
â”‚   â”‚   â”œâ”€â”€ vault-artifact.ts
â”‚   â”‚   â”œâ”€â”€ motion-controls.tsx
â”‚   â”‚   â”œâ”€â”€ pendulum.tsx
â”‚   â”‚   â”œâ”€â”€ landing.css
â”‚   â”‚   â””â”€â”€ page.tsx
â”‚   â””â”€â”€ lib/
â”‚       â”œâ”€â”€ api-security.ts
â”‚       â”œâ”€â”€ risk.ts
â”‚       â”œâ”€â”€ risk.test.mjs
â”‚       â”œâ”€â”€ copilot.mjs
â”‚       â””â”€â”€ copilot.test.mjs
â”œâ”€â”€ sentinel-contracts/
â”‚   â”œâ”€â”€ contracts/
â”‚   â”‚   â”œâ”€â”€ SentinelVault.sol
â”‚   â”‚   â””â”€â”€ MockUSD.sol
â”‚   â”œâ”€â”€ compile.mjs
â”‚   â”œâ”€â”€ test.mjs
â”‚   â””â”€â”€ demo.mjs
â””â”€â”€ README.md
```

## Real-World Applications

Aevum Sentinel explores safer payment infrastructure for:

- Autonomous AI purchasing agents.
- Business accounts payable.
- Treasury management.
- Subscription and invoice automation.
- Agent-controlled spending budgets.
- Stablecoin payment workflows.

## Current Limitations

Aevum Sentinel is an unaudited hackathon prototype intended for testnet experimentation.

- Public Aevum deployment and live tUSD8 settlement remain pending due to testnet funding restrictions.
- Demonstration policy decisions are separate from live vault policies.
- Local blockchain transactions use mock tokens.
- Gemini extraction can make mistakes and requires human review.
- Browser inspection history is not an immutable audit trail.
- The local Ganache testing environment has known dependency vulnerabilities.
- Distributed rate limiting has been verified locally; production enforcement across multiple instances requires additional testing.
- Credential rotation and further security hardening are required before production financial use.

Do not use this prototype to manage real financial assets.

## Roadmap

- [x] Interactive landing page.
- [x] Dedicated operating dashboard.
- [x] Gemini payment interpretation.
- [x] Deterministic security engine.
- [x] Smart contract firewall.
- [x] AI-to-vault payment preparation.
- [x] Distributed API rate limiting.
- [x] Local blockchain settlement demonstration.
- [x] Public web application deployment.
- [ ] Public Aevum vault deployment.
- [ ] Verified tUSD8 settlement.
- [ ] Unified blockchain activity history.
- [ ] Independent security audit.

## Developer

**Mehak Fatima**

Solo developer and creator of Aevum Sentinel.

[GitHub â€” mehakworkstation](https://github.com/mehakworkstation)

## Acknowledgements

Built using QDay Aevum, Google Gemini, Upstash Redis, OpenZeppelin, Next.js, Viem, Ethers.js, Ganache and Vercel.

---

# AEVUM SENTINEL

**MONEY MOVES. TRUST MOVES FIRST.**

Building toward a future where autonomous payments are intelligent, controlled, transparent and accountable.
