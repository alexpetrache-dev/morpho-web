# morpho-web — Morpho Risk Checker

A public web app to check the liquidation risk of any wallet on [Morpho](https://morpho.org) (Base). Enter an address and see the health factor, debt and collateral value of each position, with no wallet connection required — public on-chain data only.

Live: [morphorisk.com](https://morphorisk.com)

Part of a family of Morpho tools: [morpho-risk](https://github.com/alexpetrache-dev/morpho-risk) (CLI), [morpho-markets](https://github.com/alexpetrache-dev/morpho-markets), [morpho-rates](https://github.com/alexpetrache-dev/morpho-rates).

## Stack

- Node.js HTTP server (no framework)
- [viem](https://viem.sh) for on-chain reads via public RPC
- Plain HTML/CSS/JS frontend

## Run locally

```bash
npm install
node server.js
# open http://localhost:3000
```

## How it works

The server scans recent `SupplyCollateral` events to find a wallet's Morpho markets, reads each position and market state on-chain, and computes the health factor. A factor below 1.00 means the position can be liquidated.

## License

MIT
