# Aevum Sentinel

**Money moves. Trust moves first.**

An intelligent stablecoin payment firewall for humans and autonomous AI agents, built for the QDay Aevum Builder Challenge #1.

## The Problem

Autonomous payments introduce new financial risks, including unauthorized spending, duplicate invoices, recipient impersonation and unsafe AI-generated payment instructions.

Aevum Sentinel addresses these risks by combining AI intelligence with deterministic blockchain security controls.

## Core Features

- Gemini-powered natural language payment analysis.
- Explainable payment risk assessment.
- Smart contract spending limits.
- Trusted recipient management.
- Authorized agent permissions.
- Duplicate invoice prevention.
- Human approval for high-value agent payments.
- Emergency payment pause.
- MetaMask and Trust Wallet integration.
- Aevum Testnet wallet balance detection.
- Payment vault and settlement interface.

## Architecture

User instruction → Gemini AI → Security engine → Human authorization → Smart contract firewall → Blockchain settlement.

AI interprets payment requests but cannot override smart contract policies.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Design | Custom CSS, Boldonse typography |
| AI | Gemini 3.5 Flash Lite |
| Blockchain | QDay Aevum Testnet |
| Smart contracts | Solidity |
| Blockchain integration | Viem |
| Stablecoin | tUSD8 |

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file containing your own Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the application:

```bash
npm run dev
```

Open http://localhost:3000.

## Testing

```bash
node --test src/lib/risk.test.mjs
node --test src/lib/copilot.test.mjs
```

Smart contract tests:

```bash
cd sentinel-contracts
npm install
npm test
```

## Validation Results

- 10 payment risk engine tests passed.
- 13 smart contract tests passed.
- 8 instruction-processing tests passed.
- Successful production build.
- Zero reported vulnerabilities in the website's production dependency audit.
- Successful Gemini API integration.
- Successful Aevum wallet connection.

## Security and Current Limitations

Aevum Sentinel is a hackathon prototype intended for testnet use only.

Public testnet contract deployment and live tUSD8 settlement remain pending due to faucet eligibility restrictions.

The AI payment inspector currently evaluates demonstration policies. The separate local blockchain testing environment has known dependency vulnerabilities that require remediation.

The smart contracts have not undergone an independent security audit.

Never commit API keys, wallet private keys or recovery phrases.

## Vision

A future where autonomous financial transactions are not only intelligent, but controlled, transparent and accountable.

**AEVUM SENTINEL — MONEY MOVES. TRUST MOVES FIRST.**