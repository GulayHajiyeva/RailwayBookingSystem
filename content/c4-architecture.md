# C4 Architecture
## Level 1: context
```mermaid
flowchart TB
P[Passenger] --> S[Railway Booking System]
O[Operator and Admin] --> S
I[Ticket inspector] --> S
S <--> PP[Payment provider]
S --> M[Email server]
```
## Level 2: containers
```mermaid
flowchart LR
C[API clients and Swagger UI] -->|HTTPS JSON| A[Spring Boot application]
A -->|JDBC| D[(PostgreSQL)]
A <-->|HTTP and webhooks| PP[Mock payment provider]
A -->|SMTP| M[Mail inbox]
```
In the MVP the mock provider runs inside the application.

## Level 3: modules
```mermaid
flowchart TB
search --> booking & timetable & pricing & network
payment --> booking
ticketing --> booking & timetable
notification --> booking & identity
booking --> timetable & fleet & pricing & identity
timetable --> network & fleet
pricing --> fleet
fleet --> identity
```
Arrows are compile-time dependencies. Every module may use `common`. Events flow back without creating cycles.

## Level 4: inside a module
```mermaid
flowchart LR
W[web: controllers, DTOs] --> AP[application: services, transactions] --> DO[domain: entities, rules]
AP --> PE[persistence: repositories] --> DO
```
## Modular monolith versus microservices
Your warehouse project used microservices. This one deliberately does not.

| | This system | Microservices |
|---|---|---|
| Deployment | One application | One per service |
| Database | One, tables owned by modules | One per service |
| Booking and payment | One local transaction | Sagas and compensation |
| Calls | Java interfaces and events | Network calls and a broker |
| Infrastructure | No gateway, discovery or Kafka | All commonly needed |
