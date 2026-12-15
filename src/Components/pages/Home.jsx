import { Suspense, lazy, useEffect, useRef } from "react";
import { Download, DownloadCloud } from "lucide-react";
import { Header, CastLoader } from "../ui/index";
import MediaActionButton from "../ui/MediaActionButton";
import { expectHomeLoads } from "../../utils/initialLoad";
const TrendingContainer = lazy(() => import("../ui/TrendingContainer"));
const HomeSections = lazy(() => import("../ui/HomeSections"));
const Home = () => {
      document.title = "MoviesFlix | Movie & TV Streaming ";

      useEffect(() => {
            expectHomeLoads(["header", "trending", "upcoming", "now-playing-tv", "top-rated", "animated"]);
      }, []);

      // URLS
      const UpcomingMoviesUrl = useRef("movie/upcoming?page=1");
      const TopRatedMovies = useRef("movie/top_rated");
      const Animated = useRef("/search/multi?query=animated");
      const NowPlayingTVSeries = useRef("discover/tv?include_adult=true&include_video=true&language=en-US&page=1&sort_by=popularity.desc");
      return (
            <div className="w-full [background-image:var(--bg-gradient)] relative space-y-5 overflow-hidden font-primary min-h-dvh pb-28">
                  <div>
                        <aside aria-label="MoviesFlix for Android" className="mx-auto flex items-center gap-2.5 px-4 pt-4 sm:w-[76%] sm:gap-3 sm:px-1 sm:pt-6 md:w-2/3">
                              <img src="/logo_600.png" alt="" className="hidden size-11 shrink-0 rounded-xl bg-black/30 ring-1 ring-white/15 min-[360px]:block sm:size-12" />
                              <div className="flex-1">
                                    <p className="font-semibold text-white sm:text-lg">MoviesFlix</p>
                                    <p className="text-xs text-white/75 sm:text-sm">
                                          <span className="hidden sm:inline">Fast, native </span>Android app · 110 MB
                                    </p>
                              </div>
                              <MediaActionButton
                                    as="a"
                                    href="https://github.com/MAhmad25/TheMoviesFlix-Streaming-Platform/releases/download/v1.1.0/MoviesFlix-v1.1.0.apk"
                                    label="Download APK"
                                    aria-label="Download APK for MoviesFlix on Android"
                                    icon={Download}
                                    activeIcon={DownloadCloud}
                                    primary
                                    className="max-sm:!px-3 max-sm:!text-sm"
                              />
                        </aside>
                        <Header />
                  </div>
                  <div className="min-h-40">
                        <Suspense fallback={<CastLoader />}>
                              <TrendingContainer />
                        </Suspense>
                  </div>
                  <div className="min-h-40">
                        <Suspense fallback={<CastLoader />}>
                              <HomeSections url={UpcomingMoviesUrl.current} sectionName={"Upcoming Movies"} loadKey="upcoming" />
                        </Suspense>
                  </div>
                  <div className="min-h-40">
                        <Suspense fallback={<CastLoader />}>
                              <HomeSections url={NowPlayingTVSeries.current} sectionName={"Now Playing TV Series"} loadKey="now-playing-tv" />
                        </Suspense>
                  </div>
                  <div className="min-h-40">
                        <Suspense fallback={<CastLoader />}>
                              <HomeSections url={TopRatedMovies.current} sectionName={"Top Rated Movies"} loadKey="top-rated" />
                        </Suspense>
                  </div>
                  <div className="min-h-40 pb-20 sm:pb-0">
                        <Suspense fallback={<CastLoader />}>
                              <HomeSections url={Animated.current} sectionName={"Animated"} loadKey="animated" />
                        </Suspense>
                  </div>
            </div>
      );
};

export default Home;
