# 0002 — Market and broker data services are Python on a VM

**Status:** accepted · December 2026

## Decision
Services that talk to broker and market-data SDKs (for example the feeder, which uses Moomoo OpenD through
`futu-api`) are Python 3.11+ running as a systemd service on a VM, writing their results to Cloudflare KV /
D1 for the web apps to read.

## Why
The SDKs exist in Python; the gateways run as long-lived processes that cannot live in a Worker.

## Rules that come with it
- Pin every dependency to an exact version; the SDK version moves together with the gateway it talks to.
- Read each vendor call's documented limits before writing it, and read the vendor's error text before
  guessing why it failed.
- The web app shows where each figure came from and how old it is.
