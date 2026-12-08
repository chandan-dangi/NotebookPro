# NotebookPro – Personal Note Management System

**NotebookPro** is a full-stack personal notebook application designed to help users create, organize, manage, and access their notes in one place.

Built with modern web technologies, NotebookPro provides a simple and user-friendly interface with secure user authentication and complete note management functionality.

## Features

### 📝 Note Management
- **Create Notes:** Create new notes easily.
- **Write Notes:** Write and edit note content.
- **Read Notes:** View previously saved notes.
- **Update Notes:** Modify existing notes whenever needed.
- **Delete Notes:** Remove notes that are no longer required.
- **Save Notes:** Save notes for future access.

### 🔐 User Authentication
- **User Registration:** Create a new account using the sign-up feature.
- **User Login:** Securely access your personal account.
- **Password Recovery:** Recover account access through the password recovery feature.
- **Personal Workspace:** Manage your notes within your own account.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend development |
| Node.js | Backend runtime environment |
| Express.js | Backend API and server development |
| MongoDB | Database management |
| JavaScript | Application development |

## Project Architecture

The application follows a client-server architecture.

- **Frontend:** Built with Next.js to provide the user interface and user interactions.
- **Backend:** Built with Node.js and Express.js to handle API requests, authentication, and note-related operations.
- **Database:** MongoDB stores user information and notes.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### Installation

#### Clone the repository

```bash
git clone <repository-url>
cd NotebookPro
```

#### Setup Frontend

```bash
cd Frontend
npm install
npm run dev
```

#### Setup Backend

```bash
cd backend
npm install
npm start
```

## Environment Variables

NotebookPro requires environment variables to configure the frontend, backend, database connection, authentication, encryption, and email services.

### Frontend Configuration

Create a `.env.local` file in the frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |

### Backend Configuration

Create a `.env` file in the backend root directory:

```env
PORT=8000

DB_URL=mongodb://127.0.0.1:27017/notebookPro

JWT_SECRET=your_jwt_secret

ENCRYPTION_KEY=your_encryption_key

G_MAILID=your_gmail_address

G_MAIL_APP_PASSWORD=your_gmail_app_password
```

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `DB_URL` | MongoDB database connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |
| `ENCRYPTION_KEY` | Key used for data encryption |
| `G_MAILID` | Gmail account used for email services |
| `G_MAIL_APP_PASSWORD` | Gmail App Password used for email authentication |

**Important Security Notes:**
- Never commit `.env` or `.env.local` files to GitHub.
- Add environment files to `.gitignore`.
- Never expose `JWT_SECRET`, `ENCRYPTION_KEY`, or Gmail credentials in frontend code.
- Use strong, randomly generated secrets in production.
- Keep sensitive configuration exclusively on the backend.

Add other environment variables required by your project.

5. Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```


## License

This project is developed for learning and portfolio purposes.

---

**NotebookPro – Your Notes, Your Space.**