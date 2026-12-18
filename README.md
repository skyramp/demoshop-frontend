# Demo Shop — frontend

The web UI (admin console) for the Skyramp Demo Shop, a small e-commerce sample app: browse, add, edit and delete products, and create, view and cancel orders.
Built with React, Vite and Tailwind CSS.

Related repositories:
- [demoshop-backend](https://github.com/skyramp/demoshop-backend): the API this UI calls
- [demoshop-tests](https://github.com/skyramp/demoshop-tests): the test suite

## Run it

Start the backend first (see its README), then:

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

The UI calls the API at `http://localhost:8000`. To use another backend, set `VITE_API_URL` (read at build time), e.g. `VITE_API_URL=http://api.example.com:8000 npm run dev`.

The UI creates a random session ID, keeps it in the `demoshop_session_id` cookie, and sends it to the API as a bearer token, so each browser gets its own copy of the seed data. "Clear State" resets that copy.

## Product names and images

The sample catalogue uses real product and brand names and product photos for illustration only. They belong to their owners and are not covered by this repository's license.
