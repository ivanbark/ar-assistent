CREATE TABLE IF NOT EXISTS sensor_data (
  id UUID DEFAULT gen_random_uuid(),
  machine_id INT NOT NULL,
  sensor_type TEXT NOT NULL,
  value DOUBLE PRECISION NOT NULL,
  unit TEXT NOT NULL,
  timestamp TIMESTAMPTZ(3) NOT NULL,
  PRIMARY KEY (timestamp, id)
);

SELECT create_hypertable('sensor_data', 'timestamp');