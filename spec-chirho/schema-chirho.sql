-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16

CREATE TABLE IF NOT EXISTS steps_taken_chirho (
  id_chirho INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_code_chirho TEXT NOT NULL,
  timestamp_start_chirho TEXT NOT NULL,
  timestamp_end_chirho TEXT,
  action_taken_chirho TEXT NOT NULL,
  result_of_action_chirho TEXT,
  overview_of_result_chirho TEXT
);
