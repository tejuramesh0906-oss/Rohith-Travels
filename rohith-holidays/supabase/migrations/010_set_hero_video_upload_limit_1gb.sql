-- Increase the homepage hero video bucket limit to 1 GiB.
UPDATE storage.buckets
SET file_size_limit = 1073741824
WHERE id = 'hero-videos';
