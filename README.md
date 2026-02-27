Financial Dashboard

Financial Dashboard is a full-stack expense management system built with scalability, performance, and clean architecture in mind. The application enables users to manage financial records efficiently while maintaining a modular and extensible codebase.


<img width="1439" height="682" alt="Screenshot 2026-02-27 at 4 00 59 PM" src="https://github.com/user-attachments/assets/fc7b73c7-bcf8-4386-984c-050b3873a22e" />

📌 Overview

The system provides structured expense tracking with:
	•	Server-side pagination
	•	Dynamic filtering
	•	Real-time UI updates after mutations
	•	Aggregated expense totals

It is designed to handle growing datasets without compromising performance or maintainability.

⸻

✨ Key Features
	•	Create, update, and delete expenses
	•	Server-side pagination for scalable data retrieval
	•	Dynamic filtering support
	•	Real-time UI refresh after data changes
	•	Centralized state and loading management
	•	Aggregated total expense calculation

⸻

🧠 Frontend Architecture

The frontend is built using React with a modular, hook-driven architecture.

A dedicated custom hook — useExpenses — encapsulates:
	•	Data fetching logic
	•	Pagination state management
	•	Filter synchronization
	•	CRUD operations
	•	Loading and total state handling

This approach:
	•	Separates UI from business logic
	•	Reduces component complexity
	•	Improves reusability
	•	Enables easier testing and extension

⸻

🔄 Data Flow Design
	1.	UI components trigger actions (create, edit, delete, filter, paginate).
	2.	The custom hook communicates with an API abstraction layer.
	3.	The API layer interacts with backend endpoints.
	4.	Updated state re-renders the UI predictably.

This ensures consistent state transitions and prevents duplicated data-fetching logic.

⸻

⚙️ Scalability Considerations
	•	Pagination prevents large dataset rendering on the client
	•	Filter memoization avoids unnecessary re-fetching
	•	API abstraction isolates backend changes
	•	Controlled refetch strategy ensures data consistency

⸻

🛠 Tech Stack
	•	React (Hooks-based architecture)
	•	RESTful API integration
	•	Modular frontend structure
	•	State management using React Hooks
