# JWT Steroid

**Check whether that token is expired — without pasting its secret into a website.**

> Proof: local decoding, expiry/claim warnings and HS256 verification with WebCrypto; the secret is never saved.
> **Try it: open `index.html`, paste a test token, read the verdict.**

## Problem
Decode JWTs locally, check expiry and claims, verify HS256 — secrets never leave your device. Developers often paste sensitive input into online tools or juggle cheat sheets.

## Result
A local JWT decoder with header/payload inspection, expiry status, claim warnings and real HS256 verification via WebCrypto. The secret is never saved or sent.

Everything runs locally in one autonomous `index.html` file — no network, no account, no tracking. Your input stays in your browser (local storage only) and can be exported/imported as JSON.

## Try
1. Open `index.html` in any modern browser (double-click works).
2. Click **Load sample** to see it work instantly.
3. Edit the fields — results update live. Export JSON to keep or share your setup.

Run the logic tests with Node:

```bash
node tests/test.js
```
