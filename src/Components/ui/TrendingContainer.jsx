import { useEffect, useState } from "react";
import api from "../../utils/axios";
import { completeHomeLoad } from "../../utils/initialLoad";
import Slider from "./Slider";
import { GlassTabs } from "../liquid-glass/glass-tabs";
const TrendingContainer = () => {
      const [trendingMovie, setTrendingMovie] = useState([]);
      const [query, setQuery] = useState("movie");
      useEffect(() => {
            const controller = new AbortController();
            (async () => {
                  try {
                        const { data } = await api.get(`trending/${query}/day`, { signal: controller.signal });
                        setTrendingMovie(data.results);
                  } catch (error) {
                        if (!controller.signal.aborted) console.log(error.message);
                  } finally {
                        completeHomeLoad("trending");
                  }
            })();
            return () => controller.abort();
      }, [query]);

      return (
            <section className="w-full relative px-5">
                  <div className="trending-container-heading flex flex-wrap lg:flex-nowrap gap-3 mb-3 justify-between items-center">
                        <span className="flex-1 hidden lg:inline border-dotted border-[1px] border-gray-400"></span>
                        <h1 className="sm:text-3xl text-nowrap text-[#fefefe] text-xl">Trending Now</h1>
                        <span className="flex-1 hidden lg:inline border-dotted border-[1px] border-gray-400"></span>
                        <GlassTabs
                              options={[
                                    { label: "Movies", value: "movie" },
                                    { label: "TV Series", value: "tv" },
                              ]}
                              value={query}
                              className="trending-media-toggle"
                              highlightClassName="bg-[#ff7949]"
                              aria-label="Trending media type"
                              onValueChange={setQuery}
                        />
                  </div>
                  <Slider trendingMovie={trendingMovie} />
            </section>
      );
};

export default TrendingContainer;
