# Celegram web client

Start the [API and database](../README.md#run-locally) first. In this directory, run `npm ci --ignore-scripts` followed by `npm start`. The client expects the API on `127.0.0.1:1323`. Use port 3000 for the development server.

- [AppRouter](src/AppRouter.js) checks the token before choosing a screen.
- [ApisHandler](src/ApisHandler.js) connects registration, login and profile edits to Go. The chat and contact lists are local samples.
- [OutletContext](src/OutletContext.js) shares the session flag and current selection.
- [ChatPage](src/components/Chat/ChatPage.js) holds sample messages for the selected chat.

Run `npm run build` for the production bundle. Uploaded profile images live under `public/` and can be copied into a build. Use a clean checkout for distribution.
