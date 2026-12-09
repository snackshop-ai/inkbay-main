# Pi Testnet deposit design

## Status

Approved for the first implementation phase: user-to-app deposits only.

## Goal and scope

Let a signed-in Pi user pay **1.01 Test-Pi** to receive **100 test-INK**. The app keeps this test balance separate from the existing simulated INK balance. Pi Testnet is the only supported network in this phase.

This phase does not implement app-to-user withdrawals, create or configure hosting/database resources, deploy the backend, or handle Mainnet payments.

## Architecture

- The existing React wallet displays a separate Testnet test-INK balance and a deposit action.
- The frontend uses `window.Pi` with `username` and `payments` scopes. It keeps the Pi access token in memory and sends it only to the InkBay backend over HTTPS.
- An Express backend authenticates the token with the Pi Platform API. The Pi API key is read only from the backend environment as `PI_NETWORK_API_KEY`.
- PostgreSQL stores deposit intents, Pi payment identifiers/status, and an append-only test-INK ledger. The existing browser-local INK balance is not used for Testnet credits.
- The audited `pi-backend@0.1.3` dependency is not used for U2A; the backend calls the documented Pi Platform API endpoints directly.

## Deposit flow

1. The user selects the fixed 100 test-INK deposit and authenticates with the Pi `payments` scope if needed.
2. The frontend requests a deposit intent. The backend derives the user UID from the Pi access token and stores the fixed amount, product, and credit amount; it does not accept a client-supplied UID or amount.
3. The frontend starts `Pi.createPayment` for 1.01 Pi with the intent identifier in metadata.
4. On server approval, the backend fetches the payment from Pi, checks its direction, user UID, amount, intent, product metadata, and current state, persists the Pi payment identifier, then requests approval.
5. On server completion, the backend validates the payment and transaction against the stored intent and Pi response, requests completion, and checks Pi's verified/completed status.
6. Only after verified completion does a database transaction insert one ledger credit of 100 test-INK and mark the intent complete. A unique payment identifier and database transaction make callback retries idempotent.
7. The frontend reads the backend balance and displays the receipt/status. It never credits test-INK from a browser callback alone.

## Failure handling and security

- The server treats request bodies and browser metadata as untrusted; amount, product, UID, and credit value come from server-owned intent/payment state.
- Missing/invalid Pi authentication, mismatched payment data, pending or failed Pi status, and database/API errors are reported as errors; none produce a successful-looking credit.
- Duplicate approval/completion requests return the persisted state without repeating the ledger credit.
- An interrupted/incomplete Pi payment remains recoverable through the Pi SDK incomplete-payment callback and server payment state.
- Secrets are never placed in the frontend bundle, committed, or sent through chat. The user enters `PI_NETWORK_API_KEY` directly into the eventual hosting provider's secret manager.

## Validation and release boundary

- Add focused backend tests for mismatched identity/amount/direction, unverified completion, duplicate callbacks, and exact-once balance credit.
- Run the repository TypeScript check and production build.
- Local automated tests use mocked Pi Platform API responses. A real Sandbox/Testnet payment requires the backend, PostgreSQL, and server secret to be configured; it is not considered verified by a passing build or callback alone.
- The Pi Developers app wallet is configured, but this is only a prerequisite and not evidence of a successful payment. Confirm a real test transaction on the Pi Testnet Blockexplorer for the app wallet.
- Do not provision Render resources or deploy until the user separately confirms the hosting/cost decision.
