DROP POLICY "comments readable by all" ON public.comments;

CREATE POLICY "comments readable by all"
ON public.comments
FOR SELECT
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.comment_threads
    WHERE comment_threads.post_slug = comments.post_slug
  )
);

COMMENT ON POLICY "comments readable by all" ON public.comments IS
  'Public reads are limited to comments attached to an explicitly open discussion thread.';