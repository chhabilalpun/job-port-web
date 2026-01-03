# Job Port Web - Backend API

A professional job portal backend built with **Node.js**, **Express**, and **Sequelize**. This API handles user management and job postings, fully synchronized with a **Supabase (PostgreSQL)** cloud database.

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete jobs and users.
- **MVC Architecture**: Clean separation of concerns between Models, Views, and Controllers.
- **Database Sync**: Automatic table synchronization with Supabase using Sequelize.
- **Live Deployment**: Ready for hosting on services like Render.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (via Supabase)
- **ORM**: Sequelize
- **Environment**: Dotenv for secure credential management

## Project Structure

````text
job-port-web/
└── backend/
    ├── controllers/        # Request logic (User & Job processing)
    │   ├── jobController.js   # Logic for Job CRUD operations
    │   └── userController.js  # Logic for User management
    ├── db/                 # Database configuration
    │   └── dbconfig.js        # Sequelize connection & Supabase setup
    ├── models/             # Database blueprints (Schemas)
    │   ├── Job.js             # Job table definition
    │   └── user.js            # User table definition
    ├── .env                # Private environment variables (Hidden)
    ├── app.js              # Main entry point: Middlewares & Routes
    └── package.json        # Dependencies & Scripts


## ⚙️ Installation & Setup

1. **Clone the repository:**
```Bash
git clone <your-github-repo-url>
cd job-port-web/backend
```

2. **Install dependencies:**̀̀

```Bash
npm install
```

3. **Configure Environment Variables: Create a .env file in the backend/ folder and add your credentials:**

```env
DATABASE_URL=your_supabase_postgresql_url
PORT=4001
```

4. **Run the application:**

```Bash
npm start
```

**The server will start on http://localhost:4001 and automatically sync tables to Supabase.**
````
