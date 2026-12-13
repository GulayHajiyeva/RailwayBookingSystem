# Sequence Diagrams
## Booking seat 12
```mermaid
sequenceDiagram
actor P as Passenger
participant R as Reservation
participant DB as PostgreSQL
P->>R: POST /api/v1/reservations
R->>DB: begin, check idempotency_record
R->>DB: expire overdue holds on the seat
R->>DB: insert reservation, items, seat_allocation
alt no overlap
DB-->>R: commit
R-->>P: 201 PENDING_PAYMENT
else overlap
DB-->>R: exclusion violation
R-->>P: 409 SEAT_UNAVAILABLE
end
```
## Payment and ticket
```mermaid
sequenceDiagram
actor P as Passenger
participant Pay as payment
participant G as Provider
participant B as booking
participant T as ticketing
P->>Pay: POST /reservations/{id}/payments
Pay->>Pay: save CREATED and commit
Pay->>G: create session
G-->>Pay: provider reference
G->>Pay: signed webhook
Pay->>Pay: verify and deduplicate
Pay->>B: confirm in the same transaction
B--)T: ReservationConfirmed via outbox
T->>T: issue one ticket per item
```
If the seats can no longer be claimed, the payment is refunded automatically.

## Cancellation
```mermaid
sequenceDiagram
actor P as Passenger
participant B as booking
participant Pay as payment
participant T as ticketing
P->>B: POST /reservations/{id}/cancellation
B->>B: CANCELLED, allocations RELEASED
B--)T: ReservationCancelled
B--)Pay: ReservationCancelled
Pay->>Pay: create refund and call provider
```
