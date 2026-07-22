const { Pool } = require('pg');

class PostgresTaskRepository {
    constructor() {
        // Hardcoded temporarily to bypass the dotenvx encryption bug
        // We use 127.0.0.1 instead of localhost to avoid IPv6 resolution issues in Node 18+
        this.pool = new Pool({
            connectionString: 'postgres://postgres:dev@127.0.0.1:5434/tasks',
        });
        
        this.initDatabase();
    }

    async initDatabase() {
        const client = await this.pool.connect();
        try {
            await client.query(`
                CREATE TABLE IF NOT EXISTS tasks (
                    id SERIAL PRIMARY KEY,
                    title TEXT NOT NULL,
                    done BOOLEAN DEFAULT FALSE
                );
            `);

            const res = await client.query('SELECT COUNT(*) FROM tasks');
            if (parseInt(res.rows[0].count) === 0) {
                await client.query('INSERT INTO tasks (title, done) VALUES ($1, $2)', ['Learn Express', false]);
                await client.query('INSERT INTO tasks (title, done) VALUES ($1, $2)', ['Build an API', false]);
                await client.query('INSERT INTO tasks (title, done) VALUES ($1, $2)', ['Test with Postman', true]);
                console.log('Seeded 3 initial tasks into PostgreSQL.');
            }
        } catch (err) {
            console.error('Database initialization error:', err);
        } finally {
            client.release();
        }
    }

    async getAll() {
        const result = await this.pool.query('SELECT * FROM tasks ORDER BY id ASC');
        return result.rows;
    }

    async getById(id) {
        const result = await this.pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        return result.rows[0] || null;
    }

    async create(title, done = false) {
        const result = await this.pool.query(
            'INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *',
            [title, done]
        );
        return result.rows[0];
    }

    async update(id, title, done) {
        const result = await this.pool.query(
            'UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *',
            [title, done, id]
        );
        return result.rows[0] || null;
    }

    async delete(id) {
        const result = await this.pool.query('DELETE FROM tasks WHERE id = $1', [id]);
        return result.rowCount > 0;
    }
}

module.exports = PostgresTaskRepository;