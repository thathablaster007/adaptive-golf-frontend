const GRAPH_API_VERSION = 'v27.0';
const POST_LIMIT = 9;
const MEDIA_FIELDS =
  'id,media_type,media_url,permalink,thumbnail_url,timestamp,children{media_type,media_url,thumbnail_url}';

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
      : preview?.media_url || media.thumbnail_url;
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

  const query = new URLSearchParams({
    fields: MEDIA_FIELDS,
    limit: String(POST_LIMIT),
    access_token: accessToken,
  });
  const endpoint = `https://graph.facebook.com/${GRAPH_API_VERSION}/${encodeURIComponent(
    userId
  )}/media?${query.toString()}`;

  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    const result = await response.json();

    if (!response.ok || result.error || !Array.isArray(result.data)) {
      console.error(
        `Instagram Graph API request failed with status ${response.status} (code ${
          result.error?.code || 'invalid_response'
        }).`
      );
      return res.status(502).json({ error: 'instagram_feed_unavailable' });
    }

    const posts = result.data
      .map(mapMedia)
      .filter(Boolean)
      .sort((first, second) => {
        return new Date(second.timestamp).getTime() - new Date(first.timestamp).getTime();
      });

    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json({ posts });
  } catch (error) {
    console.error(`Instagram feed request failed (${error.name || 'unknown error'}).`);
    return res.status(502).json({ error: 'instagram_feed_unavailable' });
  }
};
