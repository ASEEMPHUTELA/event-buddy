// check-db-direct.js
require('dotenv').config({ path: './.env' });
const { Sequelize } = require('sequelize');

(async ()=>{
  try {
    console.log('Using env -> DB_NAME:', process.env.DB_NAME, 'DB_USER:', process.env.DB_USER, 'DB_HOST:', process.env.DB_HOST, 'DB_PORT:', process.env.DB_PORT);
    const sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD || process.env.DB_PASS || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
        dialect: 'postgres',
        logging: false,
      }
    );
    await sequelize.authenticate();
    console.log('Direct Sequelize: connected OK');

    const [[dbInfo]] = await sequelize.query("SELECT current_database() as db, inet_server_addr() as server_addr;");
    console.log('current_database result:', dbInfo);

    const [tables] = await sequelize.query(`
      SELECT table_schema, table_name
      FROM information_schema.tables
      WHERE table_schema NOT IN ('pg_catalog','information_schema')
      ORDER BY table_schema, table_name
      LIMIT 20;
    `);
    console.log('Some tables in DB (first 20):', tables);

    const [usersInfo] = await sequelize.query(
      "SELECT table_schema, table_name FROM information_schema.tables WHERE table_name = 'users' LIMIT 5;"
    );
    console.log('users table info:', usersInfo);
    if (usersInfo && usersInfo.length) {
      const [count] = await sequelize.query("SELECT count(*)::int as cnt FROM users;");
      console.log('users.count:', count);
      const [sample] = await sequelize.query("SELECT id, name, email, \"createdAt\" FROM users LIMIT 5;");
      console.log('users sample rows:', sample);
    } else {
      console.log('No users table found in this DB.');
    }

    await sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('Direct-check error:', err.message || err);
    process.exit(1);
  }
})();

