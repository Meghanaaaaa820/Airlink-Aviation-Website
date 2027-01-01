-- Optional for a new, empty PostgreSQL database. Existing Airlink table is supported.
CREATE TABLE IF NOT EXISTS enquiries (
 id serial PRIMARY KEY, product_slug varchar(180), name varchar(160) NOT NULL,
 company varchar(180) NOT NULL, email varchar(254) NOT NULL, phone varchar(40) NOT NULL,
 requirement varchar(120) NOT NULL, message text NOT NULL,
 status varchar(40) NOT NULL DEFAULT 'new', created_at timestamptz NOT NULL DEFAULT now()
);
