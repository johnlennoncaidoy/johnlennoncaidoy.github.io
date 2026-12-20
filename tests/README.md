# Negative tests (QA, 2026-12-16 / 12-18)

Browser tests written with Playwright. They never touch the real chat
server: every Supabase request is answered by a fake ("mock") inside the
test, so no test messages reach your inbox or email.

1. `npm run build`
2. Serve the build: `cd dist && python3 -m http.server 8767`
3. In another terminal, from this folder:
   - `node chat-negative.cjs`  chat form validation, server errors, XSS
   - `node site-negative.cjs`  navigation, storage, links, pop-ups, inbox
   - `node fixes-and-sweep.cjs 3 11 12 13 4 6 8 2`  welcome stays closed, counter,
     focus, and every theme at 6 screen sizes

The scripts point Playwright at the browser installed on the test
machine (first line of each file); change that path for your computer.
