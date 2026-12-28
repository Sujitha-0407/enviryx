# ENVIRYX

ENVIRYX lets citizens report civic and environmental problems and track them until they're resolved.

## Features
- Citizen, officer and admin roles
- Complaints by form or voice, with location and photo evidence
- Rule-based screening for suspicious photos
- Status tracking and department-wise complaint handling
- Admin tools to manage complaints, block users and post notices

## Tech stack
React, Vite, Node.js, Express, SQLite

## How to run
Needs Node.js 22.13 or newer.

    npm install
    npm start

Open http://localhost:3001

## Configuration
Set the `ADMIN_PASSWORD` and `OFFICER_CODE` environment variables before first use. Data and photos are stored in `server/enviryx.db`.
