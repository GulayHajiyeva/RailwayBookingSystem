# Business Workflows
## Reservation lifecycle
```mermaid
stateDiagram-v2
[*] --> PENDING_PAYMENT: seats claimed
PENDING_PAYMENT --> CONFIRMED: payment verified
PENDING_PAYMENT --> EXPIRED: 15 minutes pass
PENDING_PAYMENT --> CANCELLED: abandoned
CONFIRMED --> CANCELLED: cancel and refund
EXPIRED --> CONFIRMED: late payment, seats still free
```
## Search to ticket
```mermaid
flowchart LR
A[Search] --> B[Seat map] --> C[Hold] --> D{Paid in time?}
D -->|yes| E[Confirm] --> F[Ticket and QR]
D -->|no| G[Expire and release]
```
| Workflow | Key rule or edge case |
|---|---|
| Registration and login | Never reveal whether an email exists |
| Search | The date is the departure date at the passenger's origin |
| Connections (V2) | 10 min to 3 h transfer; both legs or neither |
| Schedule view | Scheduled times are never overwritten |
| Seat selection | The map is information; only a reservation claims a seat |
| Reservation | All seats or none; price computed on the server |
| Payment | Only the verified provider answer confirms |
| Ticket issue | One ticket per passenger, safe to repeat |
| Validation | Repeat scan is a warning; every scan is logged |
| Cancellation | Seats released at once, even if the refund is pending |
| Delays | Notify at 5 min, then on changes of 10 min or more |
| Master data | Publishing freezes stops and scheduled times |
