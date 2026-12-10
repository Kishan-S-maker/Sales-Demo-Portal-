// Generates a local PostgreSQL bootstrap file without logging credentials.
const fs = require('node:fs');
const dotenv = require(process.cwd() + '/node_modules/dotenv');
const env = dotenv.parse(fs.readFileSync('.env'));
const url = new URL(env.DATABASE_URL);
if (!['localhost','127.0.0.1'].includes(url.hostname)) throw Error('Expected local database');
const user = decodeURIComponent(url.username), db = decodeURIComponent(url.pathname.slice(1)), pass = decodeURIComponent(url.password);
if (![user,db].every(v => /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(v))) throw Error('Review database identifiers');
const lit = s => "'" + s.replaceAll("'", "''") + "'";
const sql = `SET password_encryption = 'scram-sha-256';
DO $bootstrap$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname=${lit(user)}) THEN CREATE ROLE "${user}" LOGIN PASSWORD ${lit(pass)}; END IF; END $bootstrap$;
SELECT 'CREATE DATABASE "${db}" OWNER "${user}"' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname=${lit(db)})\\gexec
`;
fs.writeFileSync(process.argv[2], sql, {mode:0o600});
const hba = '/var/lib/pgsql/data/pg_hba.conf';
let text = fs.readFileSync(hba,'utf8');
const marker = '# sales-demo application TCP authentication';
if (!text.includes(marker)) fs.writeFileSync(hba, `${marker}\nhost ${db} ${user} 127.0.0.1/32 scram-sha-256\nhost ${db} ${user} ::1/128 scram-sha-256\n` + text);
