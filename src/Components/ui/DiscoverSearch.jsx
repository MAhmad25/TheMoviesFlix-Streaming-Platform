import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog } from "radix-ui";
import { ClockIcon, MovieIcon, PeopleIcon, SearchIcon, StarIcon, TvIcon } from "../icons";
import { play } from "cuelume";
import { GlassCloseButton } from "./MediaActionButton";
import { GlassLayer } from "../liquid-glass/glass-layer";
import { GlassSearch } from "../liquid-glass/glass-search";
import api from "../../utils/axios";
import { artworkProps } from "../../utils/artwork";
import { groupSearchResults } from "../../utils/searchResults";
import { clearRecentSearches, readRecentSearches, rememberSearch } from "../../utils/recentSearches";
import { captureEvent } from "../../analytics/posthog.js";

const layers = [
      { value: "movie", label: "Movies", icon: <MovieIcon /> },
      { value: "tv", label: "TV", icon: <TvIcon /> },
      { value: "person", label: "People", icon: <PeopleIcon /> },
];

function SearchPanel({ close }) {
      const navigate = useNavigate();
      const panel = useRef(null);
      const [query, setQuery] = useState("");
      const [layer, setLayer] = useState(null);
      const [recent, setRecent] = useState(readRecentSearches);
      const [results, setResults] = useState({});
      const [status, setStatus] = useState("");
      const [retry, setRetry] = useState(0);
      const term = query.trim();

      useEffect(() => {
            setResults({});
            if (!term) return;
            const controller = new AbortController();
            const { signal } = controller;
            setStatus("loading");
            const timer = window.setTimeout(async () => {
                  try {
                        const { data } = await api.get("/search/multi", { params: { query: term }, signal });
                        if (signal.aborted) return;
                        const matches = groupSearchResults(data.results, term);
                        const count = Object.values(matches).reduce((total, group) => total + group.length, 0);
                        setResults(matches);
                        setRecent(rememberSearch(term));
                        setStatus("");
                        captureEvent("search_performed", {
                              query_length: term.length,
                              result_count: data.total_results ?? count,
                              has_results: count > 0,
                        });
                  } catch {
                        if (signal.aborted) return;
                        setStatus("error");
                        captureEvent("search_failed", { query_length: term.length });
                  }
            }, 220);
            return () => {
                  window.clearTimeout(timer);
                  controller.abort();
            };
      }, [term, retry]);

      const searchAgain = (text) => {
            const input = panel.current.querySelector("input");
            input.focus();
            input.setRangeText(text, 0, input.value.length, "end");
            input.dispatchEvent(new Event("input", { bubbles: true }));
      };

      const openResult = (item, category) => {
            play("press");
            captureEvent("search_result_selected", {
                  content_id: item.value,
                  content_type: category.value,
                  content_title: item.label,
            });
            close();
            navigate(`/${category.value}/details/${item.value}`);
      };

      return (
            <Dialog.Content
                  ref={panel}
                  aria-describedby={undefined}
                  className="discover-search fixed inset-x-3 z-[101] mx-auto max-w-xl font-primary text-white outline-none"
            >
                  <Dialog.Title className="sr-only">Search MoviesFlix</Dialog.Title>
                  <div className="flex items-start gap-2">
                        <GlassSearch
                              label="Search movies, TV shows and people"
                              placeholder="Movies, TV shows, people"
                              className="min-w-0 flex-1 [&>[data-glass-host]]:bg-[#46160f] [&_[data-glass-search-bar]]:border [&_[data-glass-search-bar]]:border-white/15 [&_[data-glass-search-bar]]:bg-[#46160f] [&_[data-glass-drop]_[data-glass-fallback]]:bg-[#46160f]"
                              material="tinted"
                              arrive
                              layersAfter={600}
                              limit={8}
                              onQueryChange={setQuery}
                              onLayerChange={setLayer}
                              onAction={openResult}
                              layers={layers.map((category) => ({
                                    ...category,
                                    items: results[category.value]?.map(({ image, year, rating, ...item }) => ({
                                          ...item,
                                          description: rating ? (
                                                <span className="inline-flex items-center gap-1">
                                                      {year && `${year} ·`} <StarIcon size={15} /> {rating}
                                                </span>
                                          ) : year,
                                          icon: <img {...artworkProps} alt="" src={image} className="h-9 w-7 rounded-md object-cover" />,
                                    })),
                              }))}
                              empty={!term ? "Start typing to search" : status === "loading" ? "Searching…" : status === "error" ? (
                                    <>Couldn’t load results. <button type="button" className="underline" onClick={() => setRetry((n) => n + 1)}>Retry</button></>
                              ) : "No results found"}
                        />
                        <Dialog.Close asChild>
                              <GlassCloseButton aria-label="Close search" className="relative z-30" />
                        </Dialog.Close>
                  </div>
                  {!query && !layer && recent.length > 0 && (
                        <div className="mt-3 rounded-3xl border border-white/15 bg-[#260b08]/95 p-3">
                              <div className="flex items-center justify-between px-2 text-sm">
                                    <h3>Recent searches</h3>
                                    <button type="button" className="p-2 text-[#ffb196]" onClick={() => { clearRecentSearches(); setRecent([]); }}>Clear</button>
                              </div>
                              {recent.map((text) => (
                                    <button type="button" key={text} onClick={() => searchAgain(text)} className="flex w-full items-center gap-3 rounded-xl p-2.5 text-sm text-white/80 hover:bg-white/10">
                                          <ClockIcon size={18} />
                                          <span className="truncate">{text}</span>
                                    </button>
                              ))}
                        </div>
                  )}
            </Dialog.Content>
      );
}

export default function DiscoverSearch() {
      const [open, setOpen] = useState(false);
      return (
            <Dialog.Root open={open} onOpenChange={setOpen}>
                  <Dialog.Trigger asChild>
                        <button
                              type="button"
                              aria-label="Search"
                              data-glass-host=""
                              className="relative isolate inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/70 text-neutral-900 ring-1 ring-black/10 backdrop-blur-md ring-inset outline-none select-none transition-colors hover:bg-white/80 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:bg-neutral-900/70 dark:text-white dark:ring-white/15 dark:hover:bg-neutral-900/85 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                        >
                              <GlassLayer surface="hybrid" floating />
                              <SearchIcon className="size-6" />
                        </button>
                  </Dialog.Trigger>
                  <Dialog.Portal>
                        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm" />
                        <SearchPanel close={() => setOpen(false)} />
                  </Dialog.Portal>
            </Dialog.Root>
      );
}
