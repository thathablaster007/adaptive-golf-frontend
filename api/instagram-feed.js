const GRAPH_API_VERSION = 'v27.0';
const FETCH_LIMIT = 25;
const RESPONSE_LIMIT = 9;
const OWN_MEDIA_FIELDS =
  'id,media_type,media_url,permalink,thumbnail_url,timestamp,children{media_type,media_url,thumbnail_url}';
const COLLAB_MEDIA_FIELDS =
  'id,media_type,media_url,permalink,thumbnail_url,timestamp';

const getHttpsUrl = (value) => {
  if (typeof value !== 'string') return null;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
};

const getInstagramPermalink = (value) => {
  const permalink = getHttpsUrl(value);
  if (!permalink) return null;

  const hostname = new URL(permalink).hostname;
  return hostname === 'instagram.com' || hostname.endsWith('.instagram.com')
    ? permalink
    : null;
};

const mapMedia = (media) => {
  const firstCarouselItem = media.children?.data?.[0];
  const preview = media.media_type === 'CAROUSEL_ALBUM' ? firstCarouselItem : media;
  const imageUrl =
    preview?.media_type === 'VIDEO'
      ? preview.thumbnail_url || media.thumbnail_url
      : preview?.media_url || media.media_url || media.thumbnail_url;
  const permalink = getInstagramPermalink(media.permalink);
  const safeImageUrl = getHttpsUrl(imageUrl);

  if (!media.id || !safeImageUrl || !permalink) return null;

  return {
    id: String(media.id),
    imageUrl: safeImageUrl,
    permalink,
    mediaType: media.media_type,
    timestamp: media.timestamp,
  };
};

const getLatestFirst = (first, second) => {
  const firstTimestamp = Date.parse(first.timestamp || '') || 0;
  const secondTimestamp = Date.parse(second.timestamp || '') || 0;
  return secondTimestamp - firstTimestamp;
};

const requestMedia = async (userId, edge, fields, accessToken) => {
  const query = new URLSearchParams({
    fields,
    limit: String(FETCH_LIMIT),
    access_token: accessToken,
  });
  const endpoint = `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(
    userId
  )}/${edge}?${query.toString()}`;
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
  const result = await response.json();

  if (!response.ok || result.error || !Array.isArray(result.data)) {
    const error = new Error(`Instagram ${edge} request failed`);
    error.status = response.status;
    error.code = result.error?.code || 'invalid_response';
    throw error;
  }

  return result.data;
};

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  const userId = process.env.INSTAGRAM_USER_ID?.trim();

  if (!accessToken || !userId) {
    return res.status(503).json({ error: 'instagram_feed_not_configured' });
  }

  try {
    const ownMedia = await requestMedia(userId, 'media', OWN_MEDIA_FIELDS, accessToken);
    let collaborativeMedia = [];

    try {
      collaborativeMedia = await requestMedia(
        userId,
        'collaborative_media',
        COLLAB_MEDIA_FIELDS,
        accessToken
      );
    } catch (error) {
      console.error(
        `Instagram collaborative media request failed with status ${error.status || 'unknown'} (code ${
          error.code || error.name || 'unknown_error'
        }).`
      );
    }

    const posts = [...ownMedia, ...collaborativeMedia]
      .map(mapMedia)
      .filter(Boolean)
      .filter((post, index, allPosts) => {
        return allPosts.findIndex((candidate) => candidate.id === post.id) === index;
      })
      .sort(getLatestFirst)
      .slice(0, RESPONSE_LIMIT);

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=300');
    return res.status(200).json({ posts });
  } catch (error) {
    console.error(
      `Instagram feed request failed with status ${error.status || 'unknown'} (code ${
        error.code || error.name || 'unknown_error'
      }).`
    );
    return res.status(502).json({ error: 'instagram_feed_unavailable' });
  }
};
