# Notes Backend App

A lightweight RESTful Notes API built using **Express.js**.
This project showcases a clean routing structure, controller/service separation, and an in-memory database—perfect for learning, testing, or building small prototypes.

## Features

* Full CRUD operations for notes
* Versioned API (`/api/v1/notes`)
* No external database needed (in-memory storage)
* Clean, modular, easy-to-extend architecture

## Setup Instructions

### 1️⃣ Clone the repository

```sh
git clone <your-repo-url>
cd notes-backend-app
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Start the server

```sh
npm run dev
```

## API Endpoints Overview

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /api/v1/notes     | Get all notes     |
| GET    | /api/v1/notes/:id | Get a note by ID  |
| POST   | /api/v1/notes     | Create a new note |
| PUT    | /api/v1/notes/:id | Update a note     |
| DELETE | /api/v1/notes/:id | Delete a note     |