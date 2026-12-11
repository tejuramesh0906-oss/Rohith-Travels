-- Make the admin trip creation permission explicit for databases with an
-- existing trips table whose policies do not yet allow authenticated inserts.
DROP POLICY IF EXISTS "Admin can insert trips" ON public.trips;

CREATE POLICY "Admin can insert trips" ON public.trips
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);
