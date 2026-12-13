# Architectural Decisions
| Decision | Why | Trade-off |
|---|---|---|
| Modular monolith | Local transactions, simple operations | One scaling unit |
| Allocation ranges, no segment table | Smallest model that works | Stop sequences must stay stable |
| Exclusion constraint against double booking | Holds for every code path | PostgreSQL only |
| Unpaid reservation is the hold | One source of truth | Needs expiry handling |
| Pessimistic lock for status changes, optimistic for admin edits | Confirm and expiry race | Keep lock order consistent |
| Journey stops copied from route | History stays true | Duplicated data |
| UUID keys | Safe to expose | Larger indexes |
| Short JWT with rotating refresh token | Requested, stateless | No instant revocation |
| Signed QR token without personal data | Tamper evident | Status still looked up |
| PDF rendered from snapshot | No file storage | Template changes alter old looks |
| Outbox for side effects | Survives crashes | Consumers must deduplicate |
| Provider calls outside transactions | No held connections | Needs reconciliation |
