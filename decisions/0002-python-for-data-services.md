# 0002 — Data services are Python on a VM

**Status:** accepted · December 2026

## Decision
Services that talk to vendor SDKs or long-lived gateways (market data, devices, other systems that only offer a
Python library) are Python 3.11+ running as a systemd service on a VM, writing their results to the web app's
database or cache for the app to read.

## Why
The SDKs exist in Python; the gateways run as long-lived processes that cannot live in a serverless function.

## Rules that come with it
- Pin every dependency to an exact version; an SDK's version moves together with the gateway it talks to.
- Read each vendor call's documented limits before writing it, and read the vendor's error text before
  guessing why it failed.
- The web app shows where each figure came from and how old it is.
