# Database Design
PostgreSQL with Flyway. Primary keys are `id uuid` unless noted. Money is `numeric(10,2)` plus currency; times are `timestamptz`.

| Module | Table | Key fields and constraints |
|---|---|---|
| identity | app_user | unique lower(email), password_hash, enabled, operator_id |
| identity | user_role | PK (user_id, role) |
| identity | refresh_token | unique token_hash, expires_at, revoked_at |
| network | city | unique (name, country_code) |
| network | station | city_id, unique code, time_zone |
| fleet | railway_operator | unique code |
| fleet | train_set | unique (operator_id, code), locked |
| fleet | carriage | unique (train_set_id, number), travel_class |
| fleet | seat | unique (carriage_id, number), in_service |
| timetable | route | unique (operator_id, code), train_number |
| timetable | route_stop | unique (route_id, stop_sequence), unique (route_id, station_id), offsets, distance_km |
| timetable | journey | unique (operator_id, train_number, service_date), train_set_id, status, version |
| timetable | journey_stop | unique (journey_id, stop_sequence), unique (journey_id, station_id); scheduled, expected, actual times |
| timetable | journey_event | journey_id, type, delay_minutes |
| pricing | tariff | operator_id, travel_class, base_fee, per_km, validity |
| booking | reservation | unique booking_reference, user_id, status, total_amount, expires_at, version |
| booking | reservation_item | reservation_id, journey_id, from_stop_id, to_stop_id, passenger names, price, status |
| booking | seat_allocation | journey_id, seat_id, reservation_item_id (null for blocks), from_sequence, to_sequence, status |
| booking | idempotency_record | PK (user_id, operation, key), request_hash, stored response |
| payment | payment | reservation_id, amount, status, unique (provider, provider_reference) |
| payment | payment_event | unique (provider, provider_event_id), payload |
| payment | refund | payment_id, amount, policy_percent, status |
| ticketing | ticket | reservation_item_id, unique ticket_number, token_version, status, snapshot |
| ticketing | ticket_validation | ticket_id (nullable), inspector_id, journey_id, result |
| notification | notification | user_id, unique dedup_key, status, read_at |
| common | outbox_event | event_type, payload, published_at |
| common | audit_log | actor_id, action, target |

## Critical constraints
- `seat_allocation`: exclusion constraint on journey_id, seat_id and the integer range `[from_sequence, to_sequence)` for `HELD`, `CONFIRMED`, `BLOCKED` (needs `btree_gist`). Also `CHECK from_sequence < to_sequence`.
- `payment`: one `SUCCEEDED` and one `CREATED` or `PENDING` per reservation.
- `ticket`: one `VALID` per reservation item.
- Search index: `journey_stop (station_id, scheduled_departure_at)`.

Route segments have no table: consecutive stops define them.
