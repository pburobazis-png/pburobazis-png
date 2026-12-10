/*
# Create contact_requests table (single-tenant, no auth)

1. New Tables
- `contact_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — имя посетителя из формы
  - `phone` (text, not null) — телефон для связи
  - `message` (text, nullable) — комментарий о задаче/объекте
  - `created_at` (timestamp, default now)
2. Security
- Enable RLS on `contact_requests`.
- Grant INSERT only to anon + authenticated (site form writes as anon; no SELECT grant so requests stay private).
- Insert-only policy for anon, authenticated. No read/update/delete policies: requests can only be written, never read back through the public API.
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_requests" ON contact_requests;
CREATE POLICY "anon_insert_contact_requests"
ON contact_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
