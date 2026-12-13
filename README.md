# Dead Debt

**Live demo:** https://dead-debt.vercel.app · **API:** [Dead-Man-API](https://github.com/Alrasheed-Adil/Dead-Man-API)

A web app for recording debts, including the amount, the other party and a witness, so the record exists if a person passes away and their family needs to settle what they owed or were owed. The interface is in Arabic.

## Features

- Register and log in (JWT, protected routes)
- Create a debt record with witness name and contact details
- Dashboard listing your debts and their details

## Tech stack

React, React Router, Tailwind CSS. The back end is a separate Express and MongoDB API.

## Run locally

```bash
npm install
npm start
```

The app calls the deployed API at `https://dead-man-api.onrender.com`.
