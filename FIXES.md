# FIXES

## Bug 1: App does not start (syntax error)

- File: src/models/ServiceRequest.js
- Why it happened: a comma was missing after the `priority` field, so Node cannot load the model.
- Fix: added the missing comma.

## Bug 2: Anyone can act as administrator

- File: src/middleware/auth.js
- Why it happened: `requireAdmin` used `=` (assignment) instead of `===` (comparison), so it always passed and overwrote the user's role.
- Fix: changed it to `req.user.role === 'admin'`.

## Bug 3: Requests can skip status steps

- File: src/utils/workflow.js
- Why it happened: `canTransition` accepted any later status (`next > current`), so a request could jump from Submitted to Resolved.
- Fix: a transition is allowed only when the next status is exactly one step ahead (`next === current + 1`), as the README requires.

## Bug 4: Students can read other students' requests

- File: src/routes/requests.js
- Why it happened: `GET /api/requests/:id` never checked ownership, unlike PUT and DELETE.
- Fix: added the `isOwnerOrAdmin` check, returning 403 for anyone else.

## Bug 5: Statistics count finished requests as unresolved

- File: src/routes/requests.js
- Why it happened: the stats query used `status != 'Resolved'`, so `Closed` requests were counted as unresolved.
- Fix: the query now matches only the open statuses (Submitted, Assigned, In Progress).

## Bug 6: Password hashes are returned in responses

- File: src/models/User.js
- Why it happened: register, login and `/me` return the whole user document, including the bcrypt `password` field.
- Fix: added a `toJSON` transform that removes `password` from every serialized user.

## Bug 7: Bad input returns 500 and errors leak stack traces

- File: src/middleware/errorHandler.js
- Why it happened: invalid ids (`CastError`) and over-long descriptions (`ValidationError`) had no status, so they became 500, and every error response included `stack`.
- Fix: both now return 400, and only a `message` is sent to the client (500 details stay in the server log).

## Bug 8 (warning): Duplicate index declaration

- File: src/models/User.js
- Why it happened: `unique: true` on `email` already creates the index, and the extra `schema.index(...)` line duplicated it, so Mongoose printed a warning on every start.
- Fix: removed the redundant index line. Not a functional bug, but the warning is gone.
