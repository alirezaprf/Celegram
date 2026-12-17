# Celegram

[![Tests](https://github.com/alirezaprf/Celegram/actions/workflows/test.yml/badge.svg)](https://github.com/alirezaprf/Celegram/actions/workflows/test.yml)
![Go](https://img.shields.io/badge/Go-006D80?logo=go&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-315B7D?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-202938?logo=react)
[![MIT](https://img.shields.io/badge/license-MIT-237960)](LICENSE)

A messaging prototype I built with **Go, Echo, PostgreSQL and React** between [December 28, 2023](https://github.com/alirezaprf/Celegram/commit/19b3246026cbfca02265a0be90c0698ecb1ff957) and [February 2, 2024](https://github.com/alirezaprf/Celegram/tree/597881dc77710a6b8891908cce30870ca09cac91). I wanted to understand how a messenger represents people, contacts and conversations, from a React selection state down to a database constraint.

The most interesting difference is **direction**. My contact name for a friend belongs to me. A direct chat belongs to both of us. Celegram stores those relationships differently.

| If users 12 and 34 both take an action | Stored keys | Result |
| --- | --- | --- |
| Each saves the other as a contact | `(12, 34)` and `(34, 12)` | Two independent address book entries |
| Each starts a chat with the other | `(12, 34)` both times | One direct conversation |

The [chat handler](backend/handlers/chats_router.go) sorts the two IDs before inserting a row. A [PostgreSQL uniqueness constraint](backend/db/db.go) enforces the pair at the database boundary, even when requests arrive together. [Read the design notes](docs/design.md) for what happens on a duplicate request.

## What runs today

```mermaid
flowchart LR
    UI["React client"] -->|Sign up, sign in, profile| API["Echo HTTP API"]
    UI -->|Select a conversation| State["Local sample messages"]
    API --> Auth["bcrypt and JWT"]
    API --> ORM["GORM"]
    ORM --> PG[("PostgreSQL")]
    Tool["WebSocket client"] <-->|Echo only| WS["/ws"]
```

| Area | Status |
| --- | --- |
| Accounts | Register with a profile image, sign in, validate a token, edit a profile and sign out. |
| Contacts and chats | Go routes store contacts and direct chat records. The React lists still use sample data. |
| Groups | Experimental membership handlers. Group permissions and array updates need more work. |
| Messages | The composer adds a message to the selected conversation in memory. Selecting another conversation resets it. |
| WebSocket | The server echoes a frame to its sender. Cross-user delivery and message history are unfinished. |

## Run locally

Use a disposable PostgreSQL database, Go 1.22 or newer and Node.js 22. The commands below use Bash, Docker and OpenSSL. Run them from the repository root. Keep the environment variables in the same terminal as the Go process.

```bash
export POSTGRES_PASSWORD="$(openssl rand -hex 24)"
export CELEGRAM_JWT_SECRET="$(openssl rand -hex 32)"
export CELEGRAM_DATABASE_URL="postgres://postgres:${POSTGRES_PASSWORD}@127.0.0.1:55432/celegram?sslmode=disable"

docker run --name celegram-local --rm -d \
  -e POSTGRES_PASSWORD -e POSTGRES_DB=celegram \
  -p 127.0.0.1:55432:5432 postgres:16

until docker exec celegram-local pg_isready -U postgres -d celegram; do sleep 1; done
cd backend
go run .
```

From a second terminal at the repository root, start the React client.

```bash
cd frontend
npm ci --ignore-scripts
npm start
```

Open [the sign-up page](http://localhost:3000/signup), use sample details, and attach a small `.png`, `.jpg` or `.jpeg` file. Sign in, edit your profile and sign in again to check that the password still works. Open a sample chat to try the composer.

**Use local test data only.** Uploaded images go into `frontend/public` and are visible to the development server. The browser reads the session token from a JavaScript-accessible cookie. Stop both apps with Ctrl+C. Running `docker stop celegram-local` removes this disposable container and its database. Uploaded images remain on disk.

## Tests and history

Run `go test -v ./...` from [backend](backend) for route and socket tests. The account lifecycle test runs in [GitHub Actions](.github/workflows/test.yml) with a fresh PostgreSQL service. The frontend job runs `npm run build` against the committed lockfile.

The first 23 commits retain the original messages, author and committer identities, and timestamps. Preparing this repository for publication changed commit hashes where credentials or a sample portrait were removed, including their descendants. The later commits contain the local setup, fixes, documentation and tests.

[Implementation notes](docs/design.md) · [API tests](backend/handlers/router_test.go) · [Original development history](https://github.com/alirezaprf/Celegram/commits/597881dc77710a6b8891908cce30870ca09cac91/) · [MIT license](LICENSE)
