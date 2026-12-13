# REST API
Base path `/api/v1`. Errors use Problem Details. `POST /reservations` and payment creation need `Idempotency-Key`.

| Controller | Endpoints | Access | Service |
|---|---|---|---|
| Auth | POST /auth/register, /login, /refresh, /logout | Public or token | Authentication |
| User, AdminUser | GET PATCH /users/me; GET POST /admin/users; PUT /admin/users/{id}/roles | User, Admin | User |
| Station, AdminStation | GET /stations; POST /admin/cities, /admin/stations; PATCH /admin/stations/{id} | Public, Admin | Station |
| AdminOperator, OperatorFleet | GET POST /admin/operators; GET POST /operator/train-sets; POST /operator/train-sets/{id}/carriages | Admin, Operator | Fleet |
| AdminTariff | GET POST /admin/tariffs | Admin | Pricing |
| OperatorRoute | GET POST /operator/routes | Operator | Route |
| OperatorJourney | POST /operator/journeys, /operator/journeys/{id}/publication | Operator | Journey |
| OperatorJourney | POST /operator/journeys/{id}/delays, /stop-times, /cancellation | Operator | Disruption |
| Journey | GET /journeys/{id} | Public | Journey |
| Search | GET /journeys/search?from=&to=&date=; GET /journeys/{id}/seats?fromStopId=&toStopId= | Public | JourneySearch |
| Reservation | POST GET /reservations; GET /reservations/{id} | Owner | Reservation |
| Reservation | GET /reservations/{id}/refund-quote; POST /reservations/{id}/cancellation | Owner | Cancellation |
| Payment | POST /reservations/{id}/payments; GET /payments/{id} | Owner | Payment |
| PaymentWebhook | POST /webhooks/payments/{provider} | Signature | Webhook |
| Ticket | GET /tickets, /tickets/{id}, /tickets/{id}/pdf | Owner | TicketDocument |
| Inspector | POST /inspector/ticket-validations | Inspector | Validation |
| Notification | GET /notifications; PATCH /notifications/{id} | Owner | Notification |

**Background services:** HoldExpiry, Refund, Reconciliation, TicketIssue, Delivery. **Shared rule service:** Availability.

A taken seat returns `409 SEAT_UNAVAILABLE`. Someone else's resource returns 404.
