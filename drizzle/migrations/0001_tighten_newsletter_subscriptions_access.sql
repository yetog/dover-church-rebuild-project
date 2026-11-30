DROP POLICY IF EXISTS "Authenticated users can view subscriptions" ON public.newsletter_subscriptions;
DROP POLICY IF EXISTS "Anyone can subscribe to the newsletter" ON public.newsletter_subscriptions;

REVOKE ALL ON public.newsletter_subscriptions FROM anon, authenticated;
GRANT INSERT ON public.newsletter_subscriptions TO anon, authenticated;
GRANT ALL ON public.newsletter_subscriptions TO service_role;

CREATE POLICY "Visitors can subscribe with a valid name and email"
ON public.newsletter_subscriptions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 5 AND 254
  AND email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'
);