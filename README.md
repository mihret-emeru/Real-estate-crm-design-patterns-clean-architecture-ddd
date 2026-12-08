# Real Estate CRM — Software Design and Architecture

\<p align="center">
&#x20; \<strong>Design Patterns • Clean Architecture • Domain-Driven Design\</strong>
&#x20; \<br />
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Project-Real%20Estate%20CRM-789B83?style=for-the-badge](https://img.shields.io/badge/Project-Real%20Estate%20CRM-789B83?style=for-the-badge)" alt="Project" />
&#x20; \<img src="[https://img.shields.io/badge/Course-SEng%20532-C9A66B?style=for-the-badge](https://img.shields.io/badge/Course-SEng%20532-C9A66B?style=for-the-badge)" alt="Course" />
&#x20; \<img src="[https://img.shields.io/badge/Status-In%20Progress-blue?style=for-the-badge](https://img.shields.io/badge/Status-In%20Progress-blue?style=for-the-badge)" alt="Status" />
\</p>

---

## 📌 About the Project

This repository documents our academic group assignment on **Design Patterns, Clean Architecture, and Domain-Driven Design (DDD)**, applied to our existing **Real Estate Customer Relationship Management (CRM) System**.

The purpose of this assignment is to explore how established software design principles and architectural approaches can improve the organization, maintainability, modularity, and quality of a real-world software project.

Rather than studying these concepts only theoretically, we will demonstrate their practical application through selected features of our Real Estate CRM.

## 🎯 Objectives

- Study the principles of Design Patterns, Clean Architecture, and DDD.
- Review and analyze three relevant academic research papers.
- Examine real-world case studies and identify applicable lessons.
- Apply the selected concepts to at least three meaningful CRM components.
- Test and evaluate the resulting implementation.
- Document the entire process using GitHub.

## 🏗️ Selected Application Components

| CRM Component       | Main Concept         | Intended Application                                                |
| ------------------- | -------------------- | ------------------------------------------------------------------- |
| Property Management | Clean Architecture   | Separation of business logic, application services, and data access |
| Contract Management | Domain-Driven Design | Domain entities, business rules, and domain boundaries              |
| Payment Management  | Design Patterns      | Appropriate patterns for payment integration and processing         |

## 🛠️ Technology Stack

\<p align="center"> \<img src="[https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)" alt="Next.js" /> \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)" alt="JavaScript" /> \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)" alt="MongoDB" /> \<img src="[https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)" alt="Mongoose" /> \<img src="[https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)" alt="Git" /> \<img src="[https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)" alt="GitHub" /> \</p>

## 🚀 Setup and Run Instructions

The assignment repository contains the topics that applied on exsiting CRM application. The actual CRM application is maintained in a separate project repository.

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas) account or a local MongoDB instance
- [Visual Studio Code](https://code.visualstudio.com/)

### 1. Clone the CRM application

```bash
git clone <CRM_REPOSITORY_URL>
```

Move into the project directory:

```bash
cd <CRM_PROJECT_FOLDER>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the CRM project's root directory.

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_auth_secret
NEXTAUTH_URL=http://localhost:3000
```

Replace the example values with your actual configuration. Never upload credentials or API keys to GitHub.

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
`
```
