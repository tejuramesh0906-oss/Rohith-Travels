-- Replace the original broad policies with explicit read/write policies.
-- Admin data writes require an authenticated Supabase user. Public visitors
-- can only read published trips/media and submit bookings/contact messages.

ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read upcoming trips" ON public.trips;
DROP POLICY IF EXISTS "Public can read completed trips" ON public.trips;
DROP POLICY IF EXISTS "Admin can manage trips" ON public.trips;
DROP POLICY IF EXISTS "Admin can insert trips" ON public.trips;

CREATE POLICY "Public can read published trips" ON public.trips
  FOR SELECT TO anon, authenticated
  USING (status IN ('upcoming', 'completed'));
CREATE POLICY "Authenticated users can read all trips" ON public.trips
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can create trips" ON public.trips
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update trips" ON public.trips
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete trips" ON public.trips
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Public can read trip photos" ON public.trip_photos;
DROP POLICY IF EXISTS "Admin can manage trip photos" ON public.trip_photos;
CREATE POLICY "Public can read published trip photos" ON public.trip_photos
  FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.trips
    WHERE trips.id = trip_photos.trip_id
      AND trips.status IN ('upcoming', 'completed')
  ));
CREATE POLICY "Authenticated users can read all trip photos" ON public.trip_photos
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can create trip photos" ON public.trip_photos
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update trip photos" ON public.trip_photos
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete trip photos" ON public.trip_photos
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Public can read trip videos" ON public.trip_videos;
DROP POLICY IF EXISTS "Admin can manage trip videos" ON public.trip_videos;
CREATE POLICY "Public can read published trip videos" ON public.trip_videos
  FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.trips
    WHERE trips.id = trip_videos.trip_id
      AND trips.status IN ('upcoming', 'completed')
  ));
CREATE POLICY "Authenticated users can read all trip videos" ON public.trip_videos
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can create trip videos" ON public.trip_videos
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update trip videos" ON public.trip_videos
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete trip videos" ON public.trip_videos
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Public can create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admin can read bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admin can update bookings" ON public.bookings;
CREATE POLICY "Visitors can create valid bookings" ON public.bookings
  FOR INSERT TO anon, authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.trips
    WHERE trips.id = bookings.trip_id
      AND trips.status = 'upcoming'
      AND trips.seats_left >= bookings.seats
  ));
CREATE POLICY "Authenticated users can read bookings" ON public.bookings
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update bookings" ON public.bookings
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete bookings" ON public.bookings
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Public can read public settings" ON public.settings;
DROP POLICY IF EXISTS "Admin can manage settings" ON public.settings;
CREATE POLICY "Visitors can read public settings" ON public.settings
  FOR SELECT TO anon, authenticated
  USING (key IN (
    'agency_name', 'tagline', 'whatsapp_number', 'whatsapp_template',
    'contact_email', 'contact_phone', 'address', 'instagram_url',
    'facebook_url', 'youtube_url', 'hero_image', 'currency', 'currency_symbol'
  ));
CREATE POLICY "Authenticated users can read all settings" ON public.settings
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can create settings" ON public.settings
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update settings" ON public.settings
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete settings" ON public.settings
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Public can create contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admin can read contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admin can update contact messages" ON public.contact_messages;
CREATE POLICY "Visitors can create contact messages" ON public.contact_messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);
CREATE POLICY "Authenticated users can read contact messages" ON public.contact_messages
  FOR SELECT TO authenticated
  USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update contact messages" ON public.contact_messages
  FOR UPDATE TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete contact messages" ON public.contact_messages
  FOR DELETE TO authenticated
  USING (auth.uid() IS NOT NULL);

-- Storage RLS is separate from table RLS. Keep public reads and explicitly
-- grant authenticated uploads/management for both configured media buckets.
DROP POLICY IF EXISTS "Public can view trip photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload trip photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update trip photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete trip photos" ON storage.objects;
DROP POLICY IF EXISTS "Public can view hero images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload hero images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update hero images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete hero images" ON storage.objects;

CREATE POLICY "Public can view trip photos" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'trip-photos');
CREATE POLICY "Authenticated users can upload trip photos" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'trip-photos' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update trip photos" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'trip-photos' AND auth.uid() IS NOT NULL)
  WITH CHECK (bucket_id = 'trip-photos' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete trip photos" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'trip-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Public can view hero images" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'hero-images');
CREATE POLICY "Authenticated users can upload hero images" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'hero-images' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update hero images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'hero-images' AND auth.uid() IS NOT NULL)
  WITH CHECK (bucket_id = 'hero-images' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete hero images" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'hero-images' AND auth.uid() IS NOT NULL);
