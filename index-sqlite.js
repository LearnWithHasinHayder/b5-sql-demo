const Database = require('better-sqlite3');

// Step 1: Open (or create) the SQLite database file.
const db = new Database('database.sqlite3');

// Step 2: Create the users table if it does not already exist.
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT
  )
`);

const sampleUsers = [
    ['John Doe', 'john@example.com'],
    ['Jane Smith', 'jane@example.com'],
    ['Bob Johnson', 'bob@example.com']
];


// Step 3: Check whether the table already has data.
const count = db.prepare('SELECT COUNT(*) AS count FROM users').get().count

console.log(count)

// Step 4: Insert sample rows only once (for first run).
if (count == 0) {
    const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
    for (const user of sampleUsers) {
        insert.run(user[0], user[1]);
    }
}

// Step 5: Read and print all users.
const users = db.prepare('SELECT * FROM users').all();
console.log('Users:');
users.forEach((user) => {
    console.log(`${user.id}. ${user.name} (${user.email})`);
});

//step 6: Choose which user and new values to update.
const id = 9
const name = 'John Updated';
const email = 'john.updated@example.com';

const result = db
    .prepare('UPDATE users SET name = ?, email = ? WHERE id = ?')
    .run(name, email, id);

const userss = db.prepare('SELECT * FROM users').all();
console.log('Users:');
userss.forEach((user) => {
    console.log(`${user.id}. ${user.name} (${user.email})`);
});
