CREATE TABLE IF NOT EXISTS workspace_reports (
  owner TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  note TEXT NOT NULL,
  mime TEXT NOT NULL,
  content BLOB NOT NULL CHECK(length(content) BETWEEN 1 AND 524288),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (owner, id)
);
