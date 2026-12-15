export function groupSearchResults(results, term) {
      const groups = { movie: [], tv: [], person: [] };
      for (const item of results) {
            if (!Object.hasOwn(groups, item?.media_type) || !Number.isSafeInteger(item.id) || item.id <= 0) continue;
            const art = item.poster_path || item.profile_path || item.backdrop_path;
            const year = (item.release_date || item.first_air_date || "").slice(0, 4);
            const rating = Number(item.vote_average);
            groups[item.media_type].push({
                  value: String(item.id),
                  label: item.name || item.title || item.original_name || item.original_title || "Untitled",
                  description: [year, rating > 0 && `★ ${rating.toFixed(1)}`].filter(Boolean).join(" · "),
                  image: art ? `https://image.tmdb.org/t/p/w185${art}` : "/noImage.jpg",
                  // TMDB also matches translated titles and aliases.
                  keywords: [term],
            });
      }
      return groups;
}
