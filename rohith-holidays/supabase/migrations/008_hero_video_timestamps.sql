-- Expose the optional hero video trim settings to the public homepage.
DROP POLICY IF EXISTS "Visitors can read public settings" ON public.settings;
CREATE POLICY "Visitors can read public settings" ON public.settings
  FOR SELECT TO anon, authenticated
  USING (key IN (
    'agency_name', 'tagline', 'whatsapp_number', 'whatsapp_template',
    'contact_email', 'contact_phone', 'address', 'instagram_url',
    'facebook_url', 'youtube_url', 'hero_image', 'hero_video_url',
    'hero_video_file_url', 'hero_video_start_time', 'hero_video_end_time',
    'currency', 'currency_symbol'
  ));
