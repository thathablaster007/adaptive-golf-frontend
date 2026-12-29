import React, { useEffect, useRef, useState } from 'react';
import { BsCameraReelsFill, BsImages } from 'react-icons/bs';

export const getFeedLayout = (width) => {
  if (width < 480) return { columns: 1, postCount: 1 };
  if (width < 540) return { columns: 2, postCount: 4 };
  if (width < 800) return { columns: 3, postCount: 6 };
  return { columns: 3, postCount: 9 };
};

const InstagramFeed = () => {
  const feedRef = useRef(null);
  const [layout, setLayout] = useState({ columns: 1, postCount: 1 });
  const [posts, setPosts] = useState([]);
  const [feedState, setFeedState] = useState('loading');

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return undefined;

    const updateLayout = () => {
      setLayout(getFeedLayout(feed.getBoundingClientRect().width));
    };

    updateLayout();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateLayout);
      return () => window.removeEventListener('resize', updateLayout);
    }

    const observer = new ResizeObserver(updateLayout);
    observer.observe(feed);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const loadPosts = async () => {
      try {
        const response = await fetch('/api/instagram-feed', {
          signal: controller.signal,
        });

        if (response.status === 503) {
          setFeedState('unconfigured');
          return;
        }

        if (!response.ok) {
          setFeedState('error');
          return;
        }

        const result = await response.json();
        if (!Array.isArray(result.posts)) {
          setFeedState('error');
          return;
        }

        setPosts(result.posts);
        setFeedState(result.posts.length > 0 ? 'ready' : 'empty');
      } catch (error) {
        if (error.name !== 'AbortError') setFeedState('error');
      }
    };

    loadPosts();
    return () => controller.abort();
  }, []);

  const visiblePosts = posts.slice(0, layout.postCount);

  return (
    <div ref={feedRef} className="w-full">
      {feedState === 'unconfigured' ? (
        <p className="py-8 text-center text-gray-700">
          The Instagram feed is not connected yet.
        </p>
      ) : feedState === 'error' ? (
        <p className="py-8 text-center text-gray-700">
          Instagram posts are temporarily unavailable.
        </p>
      ) : feedState === 'empty' ? (
        <p className="py-8 text-center text-gray-700">
          No recent Instagram posts are available.
        </p>
      ) : feedState === 'loading' ? (
        <div
          className="grid gap-3 sm:gap-4"
          style={{ gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))` }}
          role="status"
        >
          {Array.from({ length: layout.postCount }, (_, index) => (
            <div
              key={index}
              className="aspect-square animate-pulse rounded-md bg-black/10"
            />
          ))}
        </div>
      ) : (
        <div
          className="grid gap-3 sm:gap-4"
          style={{ gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))` }}
        >
          {visiblePosts.map((post) => (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${post.mediaType === 'VIDEO' ? 'video' : 'photo'} post on Instagram`}
              className="group relative block aspect-square overflow-hidden rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            >
              <img
                src={post.imageUrl}
                alt="Adaptive Golf Alliance Instagram post"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {post.mediaType !== 'IMAGE' && (
                <span
                  title={post.mediaType === 'VIDEO' ? 'Video' : 'Album'}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  {post.mediaType === 'VIDEO' ? (
                    <BsCameraReelsFill aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <BsImages aria-hidden="true" className="h-4 w-4" />
                  )}
                </span>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default InstagramFeed;
