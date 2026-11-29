import { createClient } from '@libsql/client'
import { seedProblems } from './seed.js'

// Local file by default; set TURSO_URL (libsql://...) and TURSO_TOKEN for a hosted database that survives restarts.
// Async, but keeps the prepare().get/all/run shape so queries read the same as before.
export async function openDb(url = process.env.TURSO_URL ?? 'file:codearena.db') {
  const client = createClient({ url, authToken: process.env.TURSO_TOKEN })
  const exec = (sql, args = []) => client.execute({ sql, args })
  const db = {
    exec: (sql) => client.executeMultiple(sql),
    batch: (stmts) => client.batch(stmts, 'write'),
    prepare: (sql) => ({
      get: async (...args) => {
        const row = (await exec(sql, args)).rows[0]
        return row && { ...row }
      },
      all: async (...args) => (await exec(sql, args)).rows.map((r) => ({ ...r })),
      run: async (...args) => {
        const r = await exec(sql, args)
        return { changes: r.rowsAffected, lastInsertRowid: Number(r.lastInsertRowid) }
      },
    }),
  }
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL, passwordHash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'learner', createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS password_resets (
      email TEXT PRIMARY KEY, otpHash TEXT NOT NULL, expiresAt INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS problems (
      id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
      difficulty TEXT NOT NULL, tags TEXT NOT NULL, statement TEXT NOT NULL,
      constraints TEXT NOT NULL, hints TEXT NOT NULL, examples TEXT NOT NULL,
      starterCode TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS testcases (
      id INTEGER PRIMARY KEY, problemSlug TEXT NOT NULL, input TEXT NOT NULL,
      expected TEXT NOT NULL, visibility TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY, userId INTEGER NOT NULL, problemSlug TEXT NOT NULL,
      language TEXT NOT NULL, sourceCode TEXT NOT NULL, action TEXT NOT NULL,
      status TEXT NOT NULL, verdict TEXT, createdAt TEXT NOT NULL
    );
  `)
  // Added after first release: profile photo as a small data URL.
  if (!(await db.prepare("SELECT 1 FROM pragma_table_info('users') WHERE name='avatar'").get())) await db.exec('ALTER TABLE users ADD COLUMN avatar TEXT')
  await seedProblems(db)
  return db
}
