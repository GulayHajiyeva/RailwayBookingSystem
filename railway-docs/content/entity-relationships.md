# Entity Relationships
```mermaid
erDiagram
app_user ||--|{ user_role : has
app_user ||--o{ refresh_token : holds
railway_operator |o--o{ app_user : employs
city ||--o{ station : contains
railway_operator ||--o{ train_set : owns
train_set ||--|{ carriage : has
carriage ||--|{ seat : has
railway_operator ||--o{ route : defines
railway_operator ||--o{ tariff : prices
route ||--|{ route_stop : lists
station ||--o{ route_stop : appears_in
route ||--o{ journey : instantiates
train_set ||--o{ journey : runs
journey ||--|{ journey_stop : calls_at
station ||--o{ journey_stop : hosts
journey ||--o{ journey_event : records
app_user ||--o{ reservation : places
reservation ||--|{ reservation_item : contains
journey ||--o{ reservation_item : booked_on
journey_stop ||--o{ reservation_item : bounds
reservation_item |o--o{ seat_allocation : claims
seat ||--o{ seat_allocation : allocated
journey ||--o{ seat_allocation : scopes
reservation ||--o{ payment : paid_by
payment ||--o{ payment_event : receives
payment ||--o{ refund : refunded_by
reservation_item ||--o{ ticket : produces
ticket |o--o{ ticket_validation : scanned
app_user ||--o{ notification : receives
```
## Why the key relationships exist
- **route to journey:** template versus dated run; stops are copied so history never changes.
- **reservation to reservation_item:** one payment covers several passengers.
- **seat_allocation:** ties a seat to a date and a range. A seat never has a booked flag.
- **reservation to payment:** each retry is a new attempt.
- **reservation_item to ticket:** a reissue supersedes the old ticket.
