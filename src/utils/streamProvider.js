/**
 * Stream providers.
 *
 * Every provider receives a TMDB id and returns an iframe-embeddable URL for a
 * movie or TV episode. The selected provider is persisted in localStorage so
 * the user's choice (and fallback if a provider goes down) survives reloads.
 *
 * Kept in one place so the stream page, analytics and tests agree on the URLs.
 */

export const STREAM_PROVIDER_STORAGE_KEY = "moviesflix.stream-provider.v1";
export const DEFAULT_STREAM_PROVIDER = "vidrift";

const streamProviders = [
      {
            id: "vidrift",
            name: "VidRift",
            movie: (id) => `https://embed.vidrift.net/embed/movie/${id}`,
            tv: (id, s, e) => `https://embed.vidrift.net/embed/tv/${id}/${s}/${e}`,
      },
      {
            id: "videasy",
            name: "Videasy",
            movie: (id) => `https://videasy.xyz/embed/movie/${id}`,
            tv: (id, s, e) => `https://videasy.xyz/embed/tv/${id}/${s}/${e}`,
      },
      {
            id: "vidlink",
            name: "VidLink",
            movie: (id) => `https://vidlink.pro/movie/${id}`,
            tv: (id, s, e) => `https://vidlink.pro/tv/${id}/${s}/${e}`,
      },
      {
            id: "autoembed",
            name: "AutoEmbed",
            movie: (id) => `https://player.autoembed.me/embed/movie/${id}`,
            tv: (id, s, e) => `https://player.autoembed.me/embed/tv/${id}/${s}/${e}`,
      },
      {
            id: "vidprime",
            name: "VidPrime",
            movie: (id) => `https://vidprime.top/movie/${id}`,
            tv: (id, s, e) => `https://vidprime.top/tv/${id}/${s}/${e}`,
      },
      {
            id: "vidcore",
            name: "VidCore",
            movie: (id) => `https://vidcore.to/movie/${id}?autoPlay=true`,
            tv: (id, s, e) => `https://vidcore.to/tv/${id}/${s}/${e}?autoPlay=true`,
      },
      {
            id: "cinemaos",
            name: "CinemaOS",
            movie: (id) => `https://cinemaos.live/player/${id}`,
            tv: (id, s, e) => `https://cinemaos.live/player/${id}/${s}/${e}`,
      },
      {
            id: "viduki",
            name: "Viduki",
            movie: (id) => `https://www.viduki.net/1/movie/${id}`,
            tv: (id, s, e) => `https://www.viduki.net/1/tv/${id}/${s}/${e}`,
      },
      {
            id: "vidsrc",
            name: "VidSrc",
            movie: (id) => `https://vsembed.ru/embed/movie/${id}`,
            tv: (id, s, e) => `https://vsembed.ru/embed/tv/${id}/${s}-${e}`,
      },
      {
            id: "nxsha",
            name: "Nxsha",
            movie: (id) => `https://web.nxsha.app/embed/movie/${id}?lang=hindi&autoplay=true`,
            tv: (id, s, e) => `https://web.nxsha.app/embed/tv/${id}/${s}/${e}?lang=hindi&autoplay=true`,
      },
];

export const STREAM_PROVIDERS = streamProviders.map(({ id, name }) => ({ id, name }));

const providersById = new Map(streamProviders.map((provider) => [provider.id, provider]));

function getStorage(storage) {
      if (storage !== undefined) return storage;
      try {
            return globalThis.localStorage || null;
      } catch {
            return null;
      }
}

export function normalizeStreamProvider(provider) {
      return providersById.has(provider) ? provider : DEFAULT_STREAM_PROVIDER;
}

/**
 * Returns the active stream provider id (used by analytics and the player).
 */
export function getStreamProvider(storage) {
      const store = getStorage(storage);
      if (!store) return DEFAULT_STREAM_PROVIDER;
      try {
            return normalizeStreamProvider(store.getItem(STREAM_PROVIDER_STORAGE_KEY));
      } catch {
            return DEFAULT_STREAM_PROVIDER;
      }
}

/**
 * Persists the selected provider. Invalid ids fall back to the default.
 */
export function setStreamProvider(provider, storage) {
      const normalized = normalizeStreamProvider(provider);
      const store = getStorage(storage);
      try {
            store?.setItem(STREAM_PROVIDER_STORAGE_KEY, normalized);
      } catch {
            // Keep the in-memory selection usable when storage is unavailable.
      }
      return normalized;
}

export function getStreamUrl({ category, id, season, episode, provider = getStreamProvider() }) {
      const selected = providersById.get(normalizeStreamProvider(provider));
      if (category === "tv") {
            return selected.tv(id, season || 1, episode || 1);
      }
      return selected.movie(id);
}
