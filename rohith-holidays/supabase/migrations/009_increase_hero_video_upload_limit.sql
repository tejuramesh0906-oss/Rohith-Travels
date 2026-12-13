-- Increase the homepage hero video bucket limit to 100 MiB.
UPDATE storage.buckets
SET file_size_limit = 104857600
WHERE id = 'hero-videos';
