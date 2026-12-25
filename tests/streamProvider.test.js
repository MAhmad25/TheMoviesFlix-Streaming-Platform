import assert from "node:assert/strict";
import test from "node:test";
import {
      DEFAULT_STREAM_PROVIDER,
      STREAM_PROVIDER_STORAGE_KEY,
      STREAM_PROVIDERS,
      getStreamProvider,
      getStreamUrl,
      setStreamProvider,
} from "../src/utils/streamProvider.js";

function memoryStorage(initial = {}) {
      const values = new Map(Object.entries(initial));
      return {
            getItem: (key) => (values.has(key) ? values.get(key) : null),
            setItem: (key, value) => values.set(key, String(value)),
            removeItem: (key) => values.delete(key),
      };
}

test("VidRift is the default provider and is used when storage is empty, removed, or invalid", () => {
      assert.equal(DEFAULT_STREAM_PROVIDER, "vidrift");
      assert.equal(getStreamProvider(memoryStorage()), "vidrift");
      assert.equal(getStreamProvider(memoryStorage({ [STREAM_PROVIDER_STORAGE_KEY]: "cineby" })), "vidrift");
      assert.equal(getStreamProvider(memoryStorage({ [STREAM_PROVIDER_STORAGE_KEY]: "unknown" })), "vidrift");
      assert.equal(getStreamProvider(null), "vidrift");
});

test("provider selection persists and rejects unknown providers", () => {
      const storage = memoryStorage();
      assert.equal(setStreamProvider("videasy", storage), "videasy");
      assert.equal(getStreamProvider(storage), "videasy");
      assert.equal(getStreamProvider(memoryStorage({ [STREAM_PROVIDER_STORAGE_KEY]: "vidcore" })), "vidcore");

      assert.equal(setStreamProvider("not-a-provider", storage), "vidrift");
      assert.equal(storage.getItem(STREAM_PROVIDER_STORAGE_KEY), "vidrift");
});

test("VidRift movie and TV URLs use the updated .net domain with TMDB id, season and episode", () => {
      assert.equal(
            getStreamUrl({ category: "movie", id: "550", provider: "vidrift" }),
            "https://embed.vidrift.net/embed/movie/550",
      );
      assert.equal(
            getStreamUrl({ category: "tv", id: "1399", season: "2", episode: "3", provider: "vidrift" }),
            "https://embed.vidrift.net/embed/tv/1399/2/3",
      );
});

test("updated domains and TV paths are used for CinemaOS, VidCore and VidSrc", () => {
      assert.equal(
            getStreamUrl({ category: "tv", id: "1399", season: "2", episode: "3", provider: "cinemaos" }),
            "https://cinemaos.live/player/1399/2/3",
      );
      assert.equal(
            getStreamUrl({ category: "movie", id: "550", provider: "vidcore" }),
            "https://vidcore.to/movie/550?autoPlay=true",
      );
      assert.equal(
            getStreamUrl({ category: "tv", id: "1399", season: "2", episode: "3", provider: "vidsrc" }),
            "https://vsembed.ru/embed/tv/1399/2-3",
      );
});

test("every provider builds movie and TV URLs with all required parameters", () => {
      STREAM_PROVIDERS.forEach(({ id }) => {
            const movieUrl = getStreamUrl({ category: "movie", id: "550", provider: id });
            const tvUrl = getStreamUrl({ category: "tv", id: "1399", season: "2", episode: "3", provider: id });
            const defaultTvUrl = getStreamUrl({ category: "tv", id: "1399", provider: id });

            assert.match(movieUrl, /^https:\/\//, id);
            assert.match(movieUrl, /550/, id);
            assert.match(tvUrl, /^https:\/\//, id);
            assert.match(tvUrl, /1399/, id);
            assert.match(tvUrl, /2/, id);
            assert.match(tvUrl, /3/, id);
            assert.match(defaultTvUrl, /1/, id);
      });
});

test("all curated working streaming providers are exposed as options", () => {
      assert.deepEqual(
            STREAM_PROVIDERS.map(({ id }) => id),
            ["vidrift", "videasy", "vidlink", "autoembed", "vidprime", "vidcore", "cinemaos", "viduki", "vidsrc", "nxsha"],
      );
});
