const mysql = require('mysql2/promise');

async function main() {
    // Step 1: Connect to MySQL server and select database.
    const db = await mysql.createConnection({
        host: '127.0.0.1',
        user: 'root',
        password: '',
        database: 'db-demo'
    });

    try {
        // Step 2: Create the users table if it does not already exist.
        await db.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255)
            )
        `);

        const sampleUsers = [
            ['John Doe', 'john@example.com'],
            ['Jane Smith', 'jane@example.com'],
            ['Bob Johnson', 'bob@example.com']
        ];

        const [countResult] = await db.execute('SELECT COUNT(*) AS count FROM users');
        const count = countResult[0].count;

        console.log(count)

        if (count === 0) {
            // Step 4: Insert sample rows only once (for first run).
            await db.query('INSERT INTO users (name, email) VALUES ?', [sampleUsers]);
        }

        // Step 5: Read and print all users.
        const [users] = await db.execute('SELECT * FROM users');
        console.log('Users:');
        users.forEach((user) => {
            console.log(`${user.id}. ${user.name} (${user.email})`);
        });

        const id = 1;
        const name = 'John Updated';
        const email = 'john.updated@example.com';

        const [result] = await db.execute(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [name, email, id]
        );

        // Step 4: Show whether an update happened.
        if (result.affectedRows === 0) {
            console.log('No user found to update.');
        } else {
            console.log(`Updated user ${id}.`);
        }


    } catch (error) {

    } finally {
        await db.end();
    }

}

main();