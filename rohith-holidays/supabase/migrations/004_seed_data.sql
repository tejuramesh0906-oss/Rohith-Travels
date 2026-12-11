-- Seed data for Rohith Holidays

-- Insert default settings
INSERT INTO settings (key, value) VALUES
  ('agency_name', '"Rohith Holidays"'),
  ('tagline', '"Rohith Holidays Travel Explore Create Memories"'),
  ('whatsapp_number', '"+919945888552"'),
  ('whatsapp_template', '"Hi {name}! Thanks for your interest in {trip_title} ({dates}). Price: {price} per person. Included: {inclusions}. Excluded: {exclusions}. Please pack: {pack_list}. Meeting point: {meeting_point}. Seats requested: {seats}. We''ll confirm your booking shortly. View trip: {trip_url}"'),
  ('contact_email', '"info@rohithholidays.com"'),
  ('contact_phone', '"+91 99458 88552"'),
  ('address', '"#144, Ground Floor, Janatha Colony, Hosur Main Road, Bommsandra Industrial Area, Anekal Taluk, Bangalore-560099"'),
  ('instagram_url', '"https://www.instagram.com/rohith_holidays__official?cnvx=NmR3cWRudnVkcDho"'),
  ('facebook_url', 'null'),
  ('youtube_url', 'null'),
  ('hero_image', 'null'),
  ('currency', '"INR"'),
  ('currency_symbol', '"₹"')
ON CONFLICT (key) DO NOTHING;

-- Insert sample upcoming trips
INSERT INTO trips (title, slug, destination, start_date, end_date, price, seats_total, seats_left, description, itinerary, inclusions, exclusions, pack_list, meeting_point, status) VALUES
(
  'Kashmir Great Lakes Trek',
  'kashmir-great-lakes-trek',
  'Kashmir',
  '2027-07-15',
  '2027-07-22',
  45000,
  12,
  8,
  'Experience the crown jewels of Kashmir on this 8-day trek through pristine alpine lakes, meadows, and mountain passes. The Kashmir Great Lakes Trek is widely considered one of India''s most beautiful treks, offering breathtaking views of snow-capped peaks, crystal-clear lakes, and vibrant wildflower meadows.',
  '[
    {"day": 1, "title": "Arrival in Srinagar", "description": "Arrive in Srinagar and transfer to Sonamarg. Acclimatization walk in the evening.", "activities": ["Airport pickup", "Drive to Sonamarg (3hrs)", "Acclimatization walk"]},
    {"day": 2, "title": "Sonamarg to Nichnai", "description": "Trek through pine forests and meadows to reach Nichnai campsite.", "activities": ["Trek 11km", "Cross Sindh River", "Camp at Nichnai"]},
    {"day": 3, "title": "Nichnai to Vishansar Lake", "description": "Cross Nichnai Pass to reach the stunning Vishansar Lake.", "activities": ["Cross Nichnai Pass (13,500ft)", "Trek 12km", "Camp near Vishansar Lake"]},
    {"day": 4, "title": "Vishansar to Gadsar", "description": "Trek past multiple lakes to reach Gadsar Lake via Gadsar Pass.", "activities": ["Cross Gadsar Pass (13,800ft)", "Pass Krishansar Lake", "Camp near Gadsar Lake"]},
    {"day": 5, "title": "Gadsar to Satsar", "description": "Traverse through the beautiful Satsar meadows with seven lakes.", "activities": ["Trek through meadows", "Pass seven Satsar lakes", "Camp at Satsar"]},
    {"day": 6, "title": "Satsar to Gangabal", "description": "Cross Zaj Pass to reach the twin lakes of Gangabal and Nundkol.", "activities": ["Cross Zaj Pass (13,500ft)", "Views of Harmukh Peak", "Camp at Gangabal"]},
    {"day": 7, "title": "Gangabal to Naranag", "description": "Descend through pine forests to Naranag and drive back to Srinagar.", "activities": ["Trek 13km descent", "Visit ancient Naranag temples", "Drive to Srinagar"]},
    {"day": 8, "title": "Departure", "description": "Transfer to Srinagar airport for your flight home.", "activities": ["Airport drop", "Farewell"]}
  ]',
  'Accommodation (tents/hotels), All meals during trek, Experienced trek guide, Permits and forest fees, Camping equipment, First aid kit, Airport transfers',
  'Flights/train to Srinagar, Personal expenses, Travel insurance, Tips for guide/porters, Any extra meals',
  'Warm layers, Waterproof jacket, Trekking boots, Backpack (50-60L), Water bottles, Sunscreen, Hat, Gloves, Headlamp, Personal medication',
  'Srinagar Airport, 10:00 AM',
  'upcoming'
),
(
  'Spiti Valley Expedition',
  'spiti-valley-expedition',
  'Himachal Pradesh',
  '2027-06-20',
  '2027-06-28',
  38000,
  10,
  6,
  'Journey through the rugged landscapes of Spiti Valley, visiting ancient monasteries, high-altitude villages, and stunning lakes. This 9-day expedition takes you through some of the most remote and beautiful regions of the Himalayas.',
  '[
    {"day": 1, "title": "Arrival in Shimla", "description": "Arrive in Shimla and prepare for the journey ahead.", "activities": ["Pickup from Shimla", "Briefing", "Overnight in Shimla"]},
    {"day": 2, "title": "Shimla to Kalpa", "description": "Drive through Kinnaur valley to reach Kalpa with views of Kinner Kailash.", "activities": ["Drive 230km", "Sutlej River views", "Overnight in Kalpa"]},
    {"day": 3, "title": "Kalpa to Tabo", "description": "Visit ancient Tabo Monastery, a UNESCO World Heritage site.", "activities": ["Drive 150km", "Tabo Monastery visit", "Overnight in Tabo"]},
    {"day": 4, "title": "Tabo to Kaza", "description": "Drive to Kaza, the capital of Spiti, via Dhankar Monastery.", "activities": ["Dhankar Monastery", "Drive to Kaza", "Overnight in Kaza"]},
    {"day": 5, "title": "Kaza - Key Monastery & Kibber", "description": "Day trip to Key Monastery and Kibber village.", "activities": ["Key Monastery", "Kibber village", "Chicham Bridge", "Overnight in Kaza"]},
    {"day": 6, "title": "Kaza to Chandratal Lake", "description": "Drive to the stunning crescent-shaped Chandratal Lake.", "activities": ["Kunzum Pass", "Chandratal Lake", "Camping at Chandratal"]},
    {"day": 7, "title": "Chandratal to Manali", "description": "Cross Rohtang Pass and descend to Manali.", "activities": ["Rohtang Pass", "Drive to Manali", "Overnight in Manali"]},
    {"day": 8, "title": "Manali Local", "description": "Explore Manali - Hadimba Temple, Old Manali, Mall Road.", "activities": ["Hidimba Temple", "Old Manali", "Mall Road", "Overnight in Manali"]},
    {"day": 9, "title": "Departure", "description": "Drop at Manali/Chandigarh for onward journey.", "activities": ["Drop at Manali/Chandigarh"]}
  ]',
  'Accommodation (homestays/hotels), All meals, Experienced driver/guide, Permits (Inner Line), All transfers, Camping at Chandratal',
  'Flights/train to Shimla, Personal expenses, Travel insurance, Tips, Extra activities',
  'Warm layers, Waterproof jacket, Comfortable shoes, Sunscreen, Hat, Sunglasses, Water bottle, Personal medication, Power bank',
  'Shimla Mall Road, 8:00 AM',
  'upcoming'
),
(
  'Kerala Backwaters & Munnar',
  'kerala-backwaters-munnar',
  'Kerala',
  '2027-08-10',
  '2027-08-16',
  32000,
  8,
  5,
  'Experience the best of Kerala - misty tea plantations of Munnar, serene backwaters of Alleppey, and the vibrant culture of Kochi. A perfect blend of nature, relaxation, and cultural immersion.',
  '[
    {"day": 1, "title": "Arrival in Kochi", "description": "Arrive in Kochi and explore Fort Kochi.", "activities": ["Airport pickup", "Fort Kochi walk", "Chinese fishing nets", "Kathakali show", "Overnight in Kochi"]},
    {"day": 2, "title": "Kochi to Munnar", "description": "Drive to Munnar through tea gardens and waterfalls.", "activities": ["Drive 130km", "Cheeyappara Falls", "Tea garden views", "Overnight in Munnar"]},
    {"day": 3, "title": "Munnar Sightseeing", "description": "Explore Munnar''s tea gardens, Eravikulam National Park, and Mattupetty Dam.", "activities": ["Eravikulam National Park", "Tea Museum", "Mattupetty Dam", "Echo Point", "Overnight in Munnar"]},
    {"day": 4, "title": "Munnar to Thekkady", "description": "Drive to Thekkady for wildlife experiences.", "activities": ["Drive 110km", "Spice plantation tour", "Boat ride on Periyar Lake", "Overnight in Thekkady"]},
    {"day": 5, "title": "Thekkady to Alleppey", "description": "Drive to Alleppey and board a traditional houseboat.", "activities": ["Drive 140km", "Houseboat check-in", "Backwater cruise", "Overnight on houseboat"]},
    {"day": 6, "title": "Alleppey to Kochi", "description": "Disembark from houseboat and return to Kochi.", "activities": ["Houseboat checkout", "Drive to Kochi", "Shopping at Lulu Mall", "Overnight in Kochi"]},
    {"day": 7, "title": "Departure", "description": "Transfer to Kochi airport for departure.", "activities": ["Airport drop"]}
  ]',
  'Accommodation (hotels/resorts), Houseboat stay with all meals, Breakfast daily, All transfers, Guide for sightseeing, Kathakali show, Boat rides',
  'Flights/train to Kochi, Lunches/dinners (except houseboat), Personal expenses, Travel insurance, Tips, Camera fees at parks',
  'Light cotton clothes, Rain jacket, Comfortable sandals, Sunscreen, Hat, Mosquito repellent, Light sweater for Munnar, Camera',
  'Kochi Airport, 10:00 AM',
  'upcoming'
);

-- Insert sample completed trips (for gallery)
INSERT INTO trips (title, slug, destination, start_date, end_date, price, seats_total, seats_left, description, itinerary, inclusions, exclusions, pack_list, meeting_point, status) VALUES
(
  'Ladakh Bike Expedition',
  'ladakh-bike-expedition',
  'Ladakh',
  '2024-06-15',
  '2024-06-25',
  55000,
  10,
  0,
  'An epic motorcycle journey through the highest motorable roads in the world. Ride through dramatic landscapes, cross high passes, and experience the raw beauty of Ladakh.',
  '[
    {"day": 1, "title": "Arrival in Leh", "description": "Acclimatization in Leh.", "activities": ["Airport pickup", "Rest day", "Leh market visit"]},
    {"day": 2, "title": "Leh Local", "description": "Visit monasteries around Leh.", "activities": ["Thiksey", "Hemis", "Shey Palace", "Shanti Stupa"]},
    {"day": 3, "title": "Leh to Nubra Valley", "description": "Cross Khardung La pass.", "activities": ["Khardung La (18,380ft)", "Diskit Monastery", "Hunder sand dunes", "Camel ride"]},
    {"day": 4, "title": "Nubra to Pangong", "description": "Ride along Shyok river to Pangong Lake.", "activities": ["Shyok river route", "Pangong Lake", "Sunset at lake"]},
    {"day": 5, "title": "Pangong to Leh", "description": "Return via Chang La pass.", "activities": ["Chang La (17,590ft)", "Return to Leh"]},
    {"day": 6, "title": "Departure", "description": "Fly back from Leh.", "activities": ["Airport drop"]}
  ]',
  'Accommodation, Bike rental (Royal Enfield 500cc), Fuel, Mechanic support, Backup vehicle, All meals, Permits, Guide',
  'Flights to Leh, Personal gear, Travel insurance, Tips, Extra fuel',
  'Riding gear, Warm layers, Waterproof, Gloves, Balaclava, Sunglasses, Sunscreen, Water bottle, Medication',
  'Leh Airport, 9:00 AM',
  'completed'
),
(
  'Meghalaya Living Root Bridges',
  'meghalaya-living-root-bridges',
  'Meghalaya',
  '2024-10-20',
  '2024-10-27',
  28000,
  12,
  0,
  'Discover the magical living root bridges of Meghalaya, trek through pristine forests, and experience the unique Khasi culture in the wettest place on Earth.',
  '[
    {"day": 1, "title": "Arrival in Guwahati/Shillong", "description": "Transfer to Shillong.", "activities": ["Pickup", "Drive to Shillong", "Ward''s Lake", "Police Bazaar"]},
    {"day": 2, "title": "Shillong to Cherrapunji", "description": "Explore waterfalls and caves.", "activities": ["Elephant Falls", "Shillong Peak", "Drive to Cherrapunji", "Nohkalikai Falls", "Mawsmai Cave"]},
    {"day": 3, "title": "Double Decker Root Bridge Trek", "description": "Trek to the famous living root bridge.", "activities": ["Trek to Nongriat (3500 steps)", "Double Decker Root Bridge", "Swim in natural pool", "Overnight in Nongriat"]},
    {"day": 4, "title": "Nongriat to Tyrna", "description": "Trek back and visit more root bridges.", "activities": ["Trek back", "Single Decker Root Bridge", "Drive to Dawki", "Umngot River boat ride", "Overnight in Dawki"]},
    {"day": 5, "title": "Dawki to Mawlynnong", "description": "Visit Asia''s cleanest village.", "activities": ["Dawki border", "Mawlynnong village", "Sky Walk", "Living root bridge", "Overnight in Mawlynnong"]},
    {"day": 6, "title": "Mawlynnong to Shillong", "description": "Return via Krang Suri Falls.", "activities": ["Krang Suri Falls", "Return to Shillong", "Laitlum Canyons", "Overnight in Shillong"]},
    {"day": 7, "title": "Departure", "description": "Transfer to Guwahati airport.", "activities": ["Drive to Guwahati", "Airport drop"]}
  ]',
  'Accommodation, All meals, Guide for treks, All transfers, Permits, Entry fees, Boat rides',
  'Flights to Guwahati, Personal expenses, Travel insurance, Tips, Extra activities',
  'Rain jacket, Quick-dry clothes, Trekking shoes, Waterproof backpack cover, Leeches socks, Insect repellent, Torch, Personal medication',
  'Guwahati Airport/Station, 8:00 AM',
  'completed'
);

-- Add sample photos for completed trips (using placeholder URLs)
INSERT INTO trip_photos (trip_id, url, alt, sort_order, is_cover)
SELECT id, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600', 'Pangong Lake at sunset', 0, true
FROM trips WHERE slug = 'ladakh-bike-expedition';

INSERT INTO trip_photos (trip_id, url, alt, sort_order, is_cover)
SELECT id, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600', 'Double Decker Living Root Bridge', 0, true
FROM trips WHERE slug = 'meghalaya-living-root-bridges';

-- Add sample videos
INSERT INTO trip_videos (trip_id, url, platform, title, sort_order)
SELECT id, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'youtube', 'Ladakh Bike Expedition Highlights', 0
FROM trips WHERE slug = 'ladakh-bike-expedition';

INSERT INTO trip_videos (trip_id, url, platform, title, sort_order)
SELECT id, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'youtube', 'Meghalaya Root Bridges Trek', 0
FROM trips WHERE slug = 'meghalaya-living-root-bridges';
