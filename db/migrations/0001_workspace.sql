CREATE TABLE IF NOT EXISTS workspace_entries (
  owner TEXT NOT NULL,
  id TEXT NOT NULL,
  day TEXT NOT NULL,
  payload TEXT NOT NULL CHECK(json_valid(payload)),
  PRIMARY KEY (owner, id)
);
CREATE INDEX IF NOT EXISTS workspace_owner_day ON workspace_entries(owner, day DESC, id);
