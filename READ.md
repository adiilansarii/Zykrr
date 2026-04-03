# AI Support Ticket Analyzer (MERN + Docker)

A full-stack application designed to automatically analyze, categorize, and prioritize incoming support tickets using local heuristic-based logic. This project demonstrates clean software engineering practices, containerization, and basic NLP pattern matching without external APIs.

## Setup and Installation

This project is fully containerized. Ensure you have Docker Desktop installed and running (including WSL 2 update if on Windows).

1. Clone the repository (or extract the ZIP):
   cd support-ticket-analyzer

2. Run with Docker Compose:
   docker compose up --build

3. Access the Application:
   - Frontend UI: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: MongoDB (Running internally via Docker)

---

## Architecture and Design Notes

### Tech Stack
- Frontend: React.js (Vite), Tailwind CSS, Axios.
- Backend: Node.js, Express.js.
- Database: MongoDB (via Mongoose) for persistent storage.
- DevOps: Docker and Docker Compose.

### Data Model
I chose a Document-based model (MongoDB) because support ticket data is semi-structured. Storing "signals" (extracted keywords) as an array allows for flexible querying and makes it easy to audit why the internal logic made a specific decision.

### API Structure
- POST /api/tickets/analyze: Accepts a raw message, runs the local analyzer service, and saves the categorized result to the database.
- GET /api/tickets: Retrieves the history of analyzed tickets, sorted by the most recent first.

---

## Local AI / NLP Logic
Since external LLM APIs were restricted, I implemented a Heuristic Keyword Engine:
- Classification: Matches words against a config-driven dictionary for Billing, Technical, Account, Feature Request, and Security.
- Urgency Detection: Scans for high-priority terms like "asap", "emergency", "broken", or "down".
- Priority Scoring: Calculated based on a combination of category severity and detected urgency signals.
- Confidence Score: A calculated ratio based on the density of keyword matches relative to the total message length.

---

## Customization Twist: Security Override
Rule: Any ticket containing security-related keywords (e.g., "hack", "breach", "unauthorized", "leak") triggers a Security category and an immediate P0 (Critical) priority.

Rationale: In a real-world environment, a billing issue is a problem, but a security breach is a liability. This rule ensures that security threats skip the standard priority queue and are flagged for immediate human intervention, regardless of how calm the user's message might be.

---

## Reflection

### Design Decisions and Trade-offs
I decided to keep the AI logic in a dedicated Service Layer (analyzer.js). This adheres to the Separation of Concerns principle, keeping the Express controllers clean and focused only on HTTP requests. 

Trade-off: I chose Keyword Frequency over a library like Natural. While less sophisticated, keyword matching is 100% predictable, requires zero training data, and runs instantly on any hardware without internet access.

### Limitations
- Context Blindness: The current engine cannot detect negation (e.g., "I do NOT have a billing issue" might still flag as Billing).
- Static Rules: The keyword dictionary is currently a hardcoded config. In a production version, these should be stored in the DB to allow updates without redeploying code.

### Future Improvements
1. Bayesian Classification: I would implement a simple Naive Bayes classifier to allow the system to learn and improve accuracy over time.
2. Sentiment Analysis: Adding a library to detect user frustration would help refine priority (e.g., an angry user gets an automatic P1).
3. Webhooks: Integrating with Slack or Email APIs to send real-time alerts for P0 Security tickets.

---

## Manual Test Results
- Input: "Refund my money asap" -> Billing, P1 (High). Verified.
- Input: "Someone hacked my account" -> Security, P0 (Critical). Verified.
- Input: "The website is slow" -> Technical, P2 (Medium). Verified.
- Input: "I have a new idea for a button" -> Feature Request, P3 (Low). Verified.