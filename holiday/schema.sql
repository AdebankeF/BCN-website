-- BCN Holiday Exchange database (Cloudflare D1). Everything here is deleted on 2027-01-31 by the Worker's daily cron.
CREATE TABLE IF NOT EXISTS wishes (
  id TEXT PRIMARY KEY,
  text TEXT NOT NULL,
  city TEXT NOT NULL,
  kind TEXT NOT NULL,              -- career | winter | joy
  via TEXT NOT NULL,               -- email | whatsapp | text
  contact TEXT NOT NULL,           -- private: never returned by public routes
  status TEXT NOT NULL DEFAULT 'pending',  -- pending | open | granted | rejected | removed
  remove_token TEXT NOT NULL UNIQUE,
  ip_hash TEXT,
  created_at INTEGER NOT NULL,
  approved_at INTEGER,
  granted_at INTEGER
);
CREATE INDEX IF NOT EXISTS wishes_status ON wishes(status);
CREATE INDEX IF NOT EXISTS wishes_ip ON wishes(ip_hash, created_at);

-- Someone offering to grant a wish
CREATE TABLE IF NOT EXISTS grants (
  id TEXT PRIMARY KEY,
  wish_id TEXT NOT NULL,
  name TEXT NOT NULL,
  how TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',      -- new | drafted | introduced | declined
  ip_hash TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS grants_status ON grants(status);

-- Gifts on offer (a person or employer offering help to several people)
CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  title TEXT,                      -- set by Banks when she approves it
  who TEXT,                        -- public description, set by Banks (e.g. "An HR manager in Toronto")
  text TEXT NOT NULL,              -- what they offered, in their words
  total INTEGER NOT NULL DEFAULT 1,
  left_count INTEGER NOT NULL DEFAULT 1,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',  -- pending | live | closed | rejected
  ip_hash TEXT,
  created_at INTEGER NOT NULL
);

-- Someone claiming one of the gifts on offer
CREATE TABLE IF NOT EXISTS claims (
  id TEXT PRIMARY KEY,
  offer_id TEXT NOT NULL,
  name TEXT NOT NULL,
  how TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',      -- new | drafted | introduced | declined
  ip_hash TEXT,
  created_at INTEGER NOT NULL
);
