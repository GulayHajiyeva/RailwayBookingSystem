# Package Structure
Base package `com.yourname.railway`. Each module has `api`, `web`, `application`, `domain`, `persistence`.

| Package | Entities | Responsibility |
|---|---|---|
| common | OutboxEvent, AuditLog | Errors, clock, money, outbox |
| identity | User, UserRole, RefreshToken | Accounts and security |
| network | City, Station | Where trains call |
| fleet | RailwayOperator, TrainSet, Carriage, Seat | Physical inventory |
| timetable | Route, RouteStop, Journey, JourneyStop, JourneyEvent | Schedules and delays |
| pricing | Tariff | Price calculation |
| booking | Reservation, ReservationItem, SeatAllocation, IdempotencyRecord | Holds, availability, cancellation |
| search | none | Read-only search and seat maps |
| payment | Payment, PaymentEvent, Refund | Attempts, webhooks, refunds |
| ticketing | Ticket, TicketValidation | PDF, QR, scans |
| notification | Notification | In-app and email |

## Rules
- Use another module only through its `api` package and refer to its data by ID.
- No cycles. Test boundaries with Spring Modulith or ArchUnit.
- Controllers hold no business rules. Entities are never returned from them.
- Admin endpoints live in the module that owns the data.
