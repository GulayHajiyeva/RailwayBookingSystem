# Overview
Passengers search, pick a seat, pay, get a PDF ticket with a QR code, cancel, and hear about delays. The hard requirement: **a seat is sold per part of a journey**.

| Actor | Does |
|---|---|
| Passenger | Books and manages own tickets |
| Operator | Runs own train sets, routes, journeys, delays |
| Administrator | Manages stations, users, operators, tariffs |
| Inspector | Validates tickets |
| Payment provider | Sends signed webhooks (mock at first) |

## Core business rules
- A booking occupies stops `[from, to)`. Two bookings conflict when each starts before the other ends.
- A hold is a `PENDING_PAYMENT` reservation lasting 15 minutes, at most 2 per user and 6 passengers each.
- Booking closes 5 minutes before expected departure.
- Refunds: 100% over 24 h before scheduled departure, 85% until 15 min before, then none. 100% for operator cancellation or a delay of 60 min or more.
- Cancellation is of the whole reservation. Connections are Version 2.
