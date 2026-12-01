CREATE TABLE public.booking_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL,
  service_key TEXT NOT NULL,
  service_label TEXT NOT NULL,
  add_ons TEXT[] NOT NULL DEFAULT '{}',
  check_in_date DATE,
  check_out_date DATE,
  nights INTEGER NOT NULL DEFAULT 0,
  total_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  pet_name TEXT NOT NULL,
  pet_breed TEXT,
  pet_age TEXT,
  pet_weight TEXT,
  pet_gender TEXT,
  temperament TEXT,
  allergies TEXT,
  dietary_restrictions TEXT,
  feeding_schedule TEXT,
  has_medication BOOLEAN NOT NULL DEFAULT false,
  medication_details TEXT,
  favorite_toys TEXT,
  bedtime_routine TEXT,
  emergency_name TEXT,
  emergency_phone TEXT,
  special_requests TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.tour_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  num_adults INTEGER NOT NULL DEFAULT 1,
  pet_info TEXT,
  questions TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.booking_requests TO anon, authenticated;
GRANT ALL ON public.booking_requests TO service_role;
GRANT INSERT ON public.tour_requests TO anon, authenticated;
GRANT ALL ON public.tour_requests TO service_role;
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;

ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit booking requests"
ON public.booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Visitors can submit tour requests"
ON public.tour_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Visitors can send contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);