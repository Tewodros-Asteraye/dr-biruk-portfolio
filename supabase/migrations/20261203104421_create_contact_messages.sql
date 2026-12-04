/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) - sender's name
  - `email` (text, not null) - sender's email address
  - `organization` (text, nullable) - sender's organization or institution
  - `subject` (text, not null) - inquiry type chosen in the form
  - `message` (text, not null) - the message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` so any visitor can send a message.
- Grant SELECT and DELETE to `service_role` only (owner reads messages privately; not exposed to the public Data API).
- Policies: anyone (anon or authenticated) may INSERT a message; no public read, update, or delete.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  organization text,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
