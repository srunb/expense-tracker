# 💰 Expense Tracker

A simple and beautiful expense tracking web application built with Node.js, Express, and SQLite.

## Features

- ✅ Add, edit, and delete expenses
- ✅ Track expenses by category
- ✅ View total spending and statistics
- ✅ Beautiful, responsive UI
- ✅ Real-time data updates
- ✅ SQLite database (no setup required)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Adding an Expense
1. Fill in the description, amount, category, and date
2. Click "Save Expense"
3. The expense will appear in your list immediately

### Editing an Expense
1. Click the "Edit" button on any expense
2. Modify the details in the form
3. Click "Save Expense" to update

### Deleting an Expense
1. Click the trash icon 🗑️ on any expense
2. Confirm the deletion

### Categories
- 🍔 Food
- 🚗 Transport
- 🛍️ Shopping
- 📄 Bills
- 🎬 Entertainment
- 💊 Health
- 📦 Other

## Project Structure

```
expense-tracker/
├── server.js           # Express server and API routes
├── package.json        # Project dependencies
├── expenses.db         # SQLite database (created automatically)
└── public/
    ├── index.html      # Frontend HTML
    ├── styles.css      # Styling
    └── app.js          # Frontend JavaScript
```

## API Endpoints

- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get single expense
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/stats` - Get statistics

## Database Schema

```sql
CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT,
    date TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## GitHub Setup

This project is ready for GitHub! Here's how to push it:

1. Initialize git (if not already done):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Create your first commit:
```bash
git commit -m "Initial commit: Expense tracker app"
```

4. Create a repository on GitHub (go to github.com and click "New repository")

5. Add the remote:
```bash
git remote add origin https://github.com/srunb/expense-tracker.git
```

6. Push to GitHub:
```bash
git push -u origin main
```

## Technologies Used

- **Backend**: Node.js, Express
- **Database**: SQLite (better-sqlite3)
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Styling**: Custom CSS with responsive design

## Future Enhancements

- [ ] User authentication
- [ ] Export to CSV/Excel
- [ ] Charts and graphs
- [ ] Budget tracking
- [ ] Monthly reports
- [ ] Dark mode

## License

MIT License - feel free to use this project for learning!

## Author

Created by srunb

## Support

For issues or questions, please open an issue on GitHub.
