-- Row Level Security policies for Rohith Holidays

-- Enable RLS on all tables
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Trips policies
-- Public can read upcoming trips
CREATE POLICY "Public can read upcoming trips" ON trips
  FOR SELECT USING (status = 'upcoming');

-- Public can read completed trips (for gallery)
CREATE POLICY "Public can read completed trips" ON trips
  FOR SELECT USING (status = 'completed');

-- Admin can do everything
CREATE POLICY "Admin can manage trips" ON trips
  FOR ALL USING (auth.role() = 'authenticated');

-- Trip photos policies
-- Public can read photos of public trips
CREATE POLICY "Public can read trip photos" ON trip_photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM trips
      WHERE trips.id = trip_photos.trip_id
      AND trips.status IN ('upcoming', 'completed')
    )
  );

-- Admin can manage photos
CREATE POLICY "Admin can manage trip photos" ON trip_photos
  FOR ALL USING (auth.role() = 'authenticated');

-- Trip videos policies
-- Public can read videos of public trips
CREATE POLICY "Public can read trip videos" ON trip_videos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM trips
      WHERE trips.id = trip_videos.trip_id
      AND trips.status IN ('upcoming', 'completed')
    )
  );

-- Admin can manage videos
CREATE POLICY "Admin can manage trip videos" ON trip_videos
  FOR ALL USING (auth.role() = 'authenticated');

-- Bookings policies
-- Public can create bookings
CREATE POLICY "Public can create bookings" ON bookings
  FOR INSERT WITH CHECK (true);

-- Admin can read all bookings
CREATE POLICY "Admin can read bookings" ON bookings
  FOR SELECT USING (auth.role() = 'authenticated');

-- Admin can update bookings
CREATE POLICY "Admin can update bookings" ON bookings
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Settings policies
-- Public can read public settings
CREATE POLICY "Public can read public settings" ON settings
  FOR SELECT USING (
    key IN (
      'agency_name', 'tagline', 'whatsapp_number', 'whatsapp_template',
      'contact_email', 'contact_phone', 'address', 'instagram_url',
      'facebook_url', 'youtube_url', 'hero_image', 'currency', 'currency_symbol'
    )
  );

-- Admin can manage all settings
CREATE POLICY "Admin can manage settings" ON settings
  FOR ALL USING (auth.role() = 'authenticated');

-- Contact messages policies
-- Public can create contact messages
CREATE POLICY "Public can create contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Admin can read all contact messages
CREATE POLICY "Admin can read contact messages" ON contact_messages
  FOR SELECT USING (auth.role() = 'authenticated');

-- Admin can update contact messages
CREATE POLICY "Admin can update contact messages" ON contact_messages
  FOR UPDATE USING (auth.role() = 'authenticated');