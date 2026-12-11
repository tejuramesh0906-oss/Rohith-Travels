-- Storage buckets for Rohith Holidays

-- Create trip-photos bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'trip-photos',
  'trip-photos',
  true,
  5242880, -- 5MB
  ARRAY['image/webp', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO NOTHING;

-- Create hero-images bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'hero-images',
  'hero-images',
  true,
  10485760, -- 10MB
  ARRAY['image/webp', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for trip-photos
CREATE POLICY "Public can view trip photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'trip-photos');

CREATE POLICY "Authenticated users can upload trip photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'trip-photos' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update trip photos" ON storage.objects
  FOR UPDATE USING (bucket_id = 'trip-photos' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete trip photos" ON storage.objects
  FOR DELETE USING (bucket_id = 'trip-photos' AND auth.role() = 'authenticated');

-- Storage policies for hero-images
CREATE POLICY "Public can view hero images" ON storage.objects
  FOR SELECT USING (bucket_id = 'hero-images');

CREATE POLICY "Authenticated users can upload hero images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'hero-images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update hero images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete hero images" ON storage.objects
  FOR DELETE USING (bucket_id = 'hero-images' AND auth.role() = 'authenticated');