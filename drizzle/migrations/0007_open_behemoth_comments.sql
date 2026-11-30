INSERT INTO public.comment_threads (post_slug) VALUES ('behemoth-empire-review') ON CONFLICT DO NOTHING;
DELETE FROM public.comment_threads WHERE post_slug = 'best-star-wars-games-ever-ranked';