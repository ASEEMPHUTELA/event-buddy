require('dotenv').config({ path: './.env' });
(async ()=>{
  try {
    console.log('--- Environment variables (relevant) ---');
    console.log('DB_NAME=', process.env.DB_NAME);
    console.log('DB_USER=', process.env.DB_USER);
    console.log('DB_HOST=', process.env.DB_HOST);
    console.log('DB_PORT=', process.env.DB_PORT);
    console.log('NODE_ENV=', process.env.NODE_ENV);

    let db;
    try { db = require('./src/models'); } catch(e) {
      try { db = require('../server/src/models'); } catch(e2) {
        console.error('Could not require ./src/models or ../server/src/models - adjust path if needed.');
        throw e2;
      }
    }

    const sequelize = db.sequelize || db.default || db;
    console.log('\n--- Sequelize info ---');
    if (sequelize.config) console.log('sequelize.config.host:', sequelize.config.host, 'database:', sequelize.config.database, 'username:', sequelize.config.username);
    try {
      const [resDb] = await sequelize.query("SELECT current_database() as db, inet_server_addr() as server_addr;");
      console.log('current_database result:', resDb);
    } catch(e) { console.error('current_database() query failed:', e.message || e); }

    try {
      const [exists] = await sequelize.query(`
        SELECT table_schema, table_name
        FROM information_schema.tables
        WHERE table_name = 'users'
        LIMIT 5;
      `);
      console.log('users table rows (information_schema):', exists);
      if (exists && exists.length) {
        const [count] = await sequelize.query("SELECT count(*)::int as cnt FROM users;");
        console.log('users.count:', count);
        const [sample] = await sequelize.query("SELECT id, name, email, \"createdAt\" FROM users LIMIT 5;");
        console.log('users sample rows:', sample);
      }
    } catch(e) { console.error('users-table check failed:', e.message || e); }

    try {
      const [v] = await sequelize.query('SELECT version();');
      console.log('Postgres version:', v);
    } catch(e){}
    process.exit(0);
  } catch (err) {
    console.error('Fatal error:', err.message || err);
    process.exit(1);
  }
})();
