# Backend (Node + Express + MySQL)

Run instructions:

1. Copy `.env.example` to `.env` and set DB credentials and JWT secret.

```cmd
copy .env.example .env
```

2. Install dependencies

```cmd
npm install
```

3. Seed database (creates admin user and sample rooms)

```cmd
npm run seed
```

4. Start server

```cmd
npm run dev
```

API base: `http://localhost:4000`
