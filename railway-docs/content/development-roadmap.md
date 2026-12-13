# Development Roadmap
| Phase | Build | Done when |
|---|---|---|
| 0 Design | Rules on paper | You can explain overlap and locking |
| 1 Foundation | Skeleton, Flyway, Testcontainers | One command starts it |
| 2 Identity | app_user, JWT | Deny by default |
| 3 Network and fleet | Stations, train sets | Seed data loaded |
| 4 Timetable | Routes, journeys | Publishing freezes schedule |
| 5 Search and pricing | Direct search, tariff | Intermediate stops found |
| 6 Availability | seat_allocation constraint | Database refuses overlaps |
| 7 Booking | Holds, idempotency, expiry | 100 requests, one winner |
| 8 Payments | Mock, webhooks, outbox | Every transition tested |
| 9 Tickets | PDF, QR, validation | A scanned QR validates |
| 10 Cancellation | Refunds | Seats rebookable |
| 11 Disruption | Delays, notifications | Only affected passengers told |
| 12 Hardening | Security, metrics, README | MVP complete |

**Version 2:** SSE, recurring timetables, connections, partial cancellation, reseating, discounts, real payment sandbox.
