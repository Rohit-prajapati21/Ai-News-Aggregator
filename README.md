# AI News Aggregator

## Overview

AI News Aggregator is a full-stack MERN application that collects news from multiple newspapers and news sources using RSS feeds and presents them on a single platform. The application is designed primarily for students preparing for competitive exams and current affairs.

Instead of visiting multiple news websites or purchasing different newspaper subscriptions, users can access news from various sources in one place. The platform also leverages AI to generate concise article summaries, helping users understand news quickly and efficiently.

---

## Problem Statement

Students preparing for competitive exams often need to read current affairs from multiple newspapers.

Challenges include:

- Reading multiple websites every day.
- Paid newspaper subscriptions.
- Time-consuming article reading.
- Difficulty organizing important news for revision.

---

## Solution

AI News Aggregator solves these problems by:

- Aggregating news from multiple RSS feeds.
- Displaying all news in a single platform.
- Using AI to generate article summaries.
- Allowing users to save important articles as personal notes.
- Helping students revise current affairs before examinations.

---

## Features

- User Authentication (JWT)
- Secure Login & Registration
- News Aggregation using RSS Feeds
- News from Multiple Sources
- AI-powered Article Summarization
- Save News as Personal Notes
- Current Affairs Preparation
- Search News
- Category Filtering
- Latest Headlines
- Responsive Design
- Protected Routes
- Cookie-based Authentication

---

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- Cookie Parser
- RSS Feed Integration
- Node Cron

### AI Integration

- AI-powered News Summarization
- Automatic summary generation for articles

---

## System Workflow

1. Node Cron periodically fetches news from multiple RSS feeds.
2. News articles are processed and stored in MongoDB.
3. Users browse the latest news on the website.
4. Users can generate AI summaries of articles.
5. Users can save important articles as notes.
6. Saved notes help students during exam revision.

---

## Performance Optimizations

- TypeScript for type safety
- Modular backend architecture
- MongoDB Indexing
- Pagination
- Efficient API design
- Optimized React rendering
- Lazy loading where applicable
- Secure HTTP-only Cookies
- Environment Variables
- Error Handling Middleware
- Input Validation
- Optimized Database Queries

---

## Project Structure

```
News-App/
│
├── frontend/
│   ├── React
│   ├── TypeScript
│   └── Tailwind CSS
│
├── backend/
│   ├── Express.js
│   ├── MongoDB
│   ├── RSS Feed Service
│   ├── AI Integration
│   └── Authentication
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Backend requires the following environment variables:

```
PORT=
MONGO_URI=
JWT_SECRET=
NEWS_API_KEY=
AI_API_KEY=
```

---

## Future Improvements

- Personalized news recommendations
- AI-powered question generation from news articles
- Multi-language support
- Bookmark collections
- Push notifications
- Reading history
- Dark Mode
- Admin Dashboard
- Analytics Dashboard

---

## Author

**Rohit Prajapati**

Full Stack MERN Developer

Technologies:
React • TypeScript • Node.js • Express.js • MongoDB • Tailwind CSS
