# Celegram design notes

## One conversation, two contact lists

A contact has an owner, a target and a display name. The owner and target form a composite primary key. Reversing them changes the meaning. The [contact model](../backend/models/contact.go) lets each person choose a different label.

A chat uses a separate primary key. The server stores `min(currentUser, peer)` in `user_a` and `max(currentUser, peer)` in `user_b`. The unique constraint on those two columns is important because two clients can both attempt to create the same conversation.

```mermaid
sequenceDiagram
    participant A as User 12
    participant B as User 34
    participant API as Go API
    participant DB as PostgreSQL
    A->>API: POST /chats/34
    API->>DB: INSERT pair (12, 34)
    DB-->>API: New chat ID
    API-->>A: 201 Created
    B->>API: POST /chats/12
    API->>DB: INSERT pair (12, 34)
    DB-->>API: Unique constraint violation
    API-->>B: 500 Failed to create chat
```

The second request cannot create a duplicate. The handler still maps insert failures to a generic error. A future version could return the existing chat ID on a conflict. The uniqueness constraint applies to the pair as stored. A writer bypassing the handler would also need to preserve the ordering rule.

## Account lifecycle

1. [Registration](../backend/handlers/auth.go) receives multipart fields and a profile image. The server assigns a UUID filename and writes it under the frontend's public directory. The account record stores the filename.
2. The [User model](../backend/models/user.go) hashes a new password with bcrypt. Authentication compares the submitted password with the stored hash.
3. On success, the server signs an HS256 token containing the user ID and a 24-hour expiry. The [React API module](../frontend/src/ApisHandler.js) supplies the token in an Authorization header.
4. The [profile handler](../backend/handlers/user_routes.go) accepts first name, last name and bio. The browser form also asks for an email on sign-up. The current backend does not persist that field.

### Why test login twice?

The original GORM hook ran on every save. Updating a bio could therefore hash the password hash again. The publication revision uses a creation hook instead. The [PostgreSQL test](../backend/handlers/router_test.go) registers an account, signs in, edits its profile, signs in with the same password and reads the new name back. A future password change endpoint would need its own hashing step.

## Route map

All HTTP paths below use the `/api/v1` prefix.

| Request | Purpose |
| --- | --- |
| `POST /register` and `POST /login` | Create an account and obtain a token |
| `GET /users/checktoken` | Verify the current token |
| `GET /users/` and `PATCH /users/` | Read and edit your profile |
| `GET /users/search?username=…` | Find users by username |
| `GET /users/contacts/` and `POST /users/contacts/` | List and create entries in your address book |
| `POST /chats/:chat_id` | Start a direct chat. For this single operation the parameter is the peer's user ID. |
| `GET /chats` and `GET /chats/:chat_id` | Read your conversations by chat ID |
| `POST /groups` and `PATCH /groups/:group_id` | Experimental group creation and membership changes |

## What a sent message does

[SendMessage.js](../frontend/src/components/Chat/SendMessage.js) appends a bubble to React state. [ChatPage.js](../frontend/src/components/Chat/ChatPage.js) initializes that state from sample messages on each selection. The registered [WebSocket handler](../backend/handlers/main.go) lives at `/ws` outside the API prefix and replies only to its own connection. The [message model](../backend/models/message.go) exists, but these paths do not write messages to it.

Connecting those parts would require authenticated sockets, a conversation membership check, persistent message IDs and a way to resume after disconnects. The current tests cover echo behavior only.

[Back to Celegram](../README.md)
