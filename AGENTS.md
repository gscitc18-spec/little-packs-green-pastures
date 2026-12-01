# Agent Guide

## Architecture

- Visitor-submitted data (bookings, tour requests, contact messages) is stored in the `public` schema tables `booking_requests`, `tour_requests`, and `contact_messages`; forms must insert a real row on submit and surface a visible error when the insert fails, rather than showing a success message unconditionally. Why: the site's purpose is capturing enquiries, and a form that only toasts loses every submission.
- Those tables grant `INSERT` to `anon`/`authenticated` but no `SELECT`: visitors may submit, never read back what others submitted. Why: submissions contain personal contact details.
- Keep application tables and functions in `public`; do not alter managed tables in `auth`, `storage`, `realtime`, `supabase_functions`, or `vault`.
