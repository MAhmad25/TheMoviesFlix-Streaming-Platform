import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BackIcon, InstantIcon, NextIcon, PlayIcon, StarIcon, TrailerIcon } from "../icons";
import { play } from "cuelume";
import api from "../../utils/axios";
import { completeHomeLoad } from "../../utils/initialLoad";
import { artworkProps } from "../../utils/artwork";
import {
      Carousel,
      CarouselContent,
      CarouselSlide,
      CarouselPrev,
      CarouselNext,
      CarouselPagination,
      useCarousel,
} from "./carousel";
import { HomeAction } from "./MediaActionButton";
import MediaBadge from "./MediaBadge";

const HERO_LIMIT = 5;
const AUTOPLAY = { delay: 4500, resumeAfter: 2500 };

function toHeroSlide(item) {
      const mediaType = item.media_type === "tv" ? "tv" : "movie";
      const title = item.original_title || item.title || item.original_name || item.name || "Untitled";
      const year = (item.release_date || item.first_air_date || "").slice(0, 4);
      const artwork = item.backdrop_path || item.poster_path;

      return {
            id: `${mediaType}-${item.id}`,
            title,
            year,
            mediaType,
            rating: item.vote_average,
            src: artwork ? `https://image.tmdb.org/t/p/w780${artwork}` : "/noImage.jpg",
            srcSet: artwork ? `https://image.tmdb.org/t/p/w780${artwork} 780w, https://image.tmdb.org/t/p/w1280${artwork} 1280w` : undefined,
            alt: `${title} backdrop`,
            label: "Trending today",
            watchTo: `/${mediaType}/details/${item.id}/${mediaType === "tv" ? "watch/1/1" : "watch"}`,
            trailerTo: `/${mediaType}/details/${item.id}/trailer`,
      };
}

function ShowSlide({ title, index }) {
      const { scrollTo } = useCarousel();
      return (
            <button
                  type="button"
                  aria-label={`Show ${title}`}
                  onClick={() => scrollTo(index)}
                  className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
            />
      );
}

const Header = () => {
      const [slides, setSlides] = useState([]);

      useEffect(() => {
            const controller = new AbortController();
            api.get("trending/all/day", { signal: controller.signal })
                  .then(({ data }) => {
                        if (controller.signal.aborted) return;
                        const featured = (data.results || [])
                              .filter((item) => item.media_type === "movie" || item.media_type === "tv")
                              .slice(0, HERO_LIMIT)
                              .map(toHeroSlide);
                        setSlides(featured);
                  })
                  .catch(() => {
                        if (!controller.signal.aborted) setSlides([]);
                  })
                  .finally(() => completeHomeLoad("header"));

            return () => controller.abort();
      }, []);

      if (slides.length === 0) {
            return (
                  <header className="relative w-full pt-4 sm:pt-6 pb-6 overflow-hidden select-none bg-[#120403]">
                        <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5 md:gap-6 px-2 sm:px-4">
                              <div className="hidden sm:block shrink-0 w-[14%] sm:w-[16%] md:w-[18%] h-[38vh] sm:h-[42vh] md:h-[44vh] max-h-[460px] rounded-2xl sm:rounded-3xl bg-white/[0.04] opacity-50 overflow-hidden" />

                              <div className="w-[84%] sm:w-[76%] md:w-2/3 h-[42vh] sm:h-[46vh] md:h-[48vh] min-h-[320px] sm:min-h-[360px] max-h-[500px] rounded-2xl sm:rounded-3xl bg-white/[0.07] overflow-hidden flex flex-col justify-end p-6 sm:p-10">
                                    <div className="flex flex-col gap-4 max-w-xl">
                                          <div className="h-6 w-32 rounded-full bg-white/10" />
                                          <div className="h-10 sm:h-14 w-3/4 rounded-xl bg-white/15" />
                                          <div className="flex gap-3">
                                                <div className="h-4 w-16 rounded bg-white/10" />
                                                <div className="h-4 w-14 rounded bg-white/10" />
                                          </div>
                                          <div className="h-8 w-full rounded bg-white/5" />
                                          <div className="flex gap-3 pt-2">
                                                <div className="h-10 w-28 rounded-full bg-white/15" />
                                                <div className="h-10 w-24 rounded-full bg-white/10" />
                                          </div>
                                    </div>
                              </div>

                              <div className="hidden sm:block shrink-0 w-[14%] sm:w-[16%] md:w-[18%] h-[38vh] sm:h-[42vh] md:h-[44vh] max-h-[460px] rounded-2xl sm:rounded-3xl bg-white/[0.04] opacity-50 overflow-hidden" />
                        </div>
                  </header>
            );
      }

      return (
            <header className="relative w-full pt-2 sm:pt-4 pb-4 sm:pb-6 overflow-hidden leading-none font-primary select-none group">
                  <Carousel
                        loop
                        align="center"
                        duration={18}
                        autoplay={AUTOPLAY}
                        light
                        className="relative w-full"
                  >
                        {/* Floating Navigation Arrows */}
                        <CarouselPrev
                              position="none"
                              className="absolute left-2 sm:left-4 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 pointer-events-auto"
                              render={
                                    <button
                                          type="button"
                                          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-transparent text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 active:scale-95"
                                    >
                                          <BackIcon className="size-7" />
                                    </button>
                              }
                        />
                        <CarouselNext
                              position="none"
                              className="absolute right-2 sm:right-4 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 pointer-events-auto"
                              render={
                                    <button
                                          type="button"
                                          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-transparent text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 active:scale-95"
                                    >
                                          <NextIcon className="size-7" />
                                    </button>
                              }
                        />

                        {/* Carousel Track with Centered Active Card & Borderless Peeking Neighbor Cards */}
                        <CarouselContent className="-ms-3 sm:-ms-5 md:-ms-6 py-2">
                              {slides.map((slide, index) => {
                                    const isPriority = index === 0;

                                    return (
                                          <CarouselSlide
                                                key={slide.id}
                                                className="ps-3 sm:ps-5 md:ps-6 basis-[84%] sm:basis-[76%] md:basis-2/3 [contain:paint]"
                                          >
                                                <div
                                                      className="relative w-full h-[42vh] sm:h-[46vh] md:h-[48vh] min-h-[320px] sm:min-h-[360px] max-h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden select-none bg-[#140403]"
                                                >
                                                      <img
                                                            {...artworkProps}
                                                            src={slide.src}
                                                            srcSet={slide.srcSet}
                                                            sizes="(min-width: 768px) 67vw, 84vw"
                                                            alt={slide.alt}
                                                            loading={isPriority ? "eager" : "lazy"}
                                                            fetchPriority={isPriority ? "high" : "auto"}
                                                            className="absolute inset-0 size-full object-cover pointer-events-none"
                                                      />

                                                      {/* Cinematic Scrims for razor-sharp typography */}
                                                      <div
                                                            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/95 via-black/40 to-transparent"
                                                            aria-hidden="true"
                                                      />
                                                      <div
                                                            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/75 via-transparent to-transparent"
                                                            aria-hidden="true"
                                                      />

                                                      <ShowSlide title={slide.title} index={index} />

                                                      {/* Slide Content */}
                                                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col items-start gap-3 sm:gap-4 max-w-3xl pointer-events-none">
                                                            {/* Pill Badge */}
                                                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#ffb196] bg-[#300b07]/90">
                                                                  <InstantIcon size={16} className="text-[#ff7949]" />
                                                                  <span>{slide.label}</span>
                                                            </div>

                                                            {/* Title */}
                                                            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-xl line-clamp-2 leading-[1.08]">
                                                                  {slide.title}
                                                            </h1>

                                                            {/* Meta Info */}
                                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/80 font-medium">
                                                                  {Number(slide.rating) > 0 && (
                                                                        <span className="inline-flex items-center gap-1.5 font-bold text-[#ffd478]">
                                                                              <StarIcon size={18} />
                                                                              <span>{Number(slide.rating).toFixed(1)} / 10</span>
                                                                        </span>
                                                                  )}
                                                                  {slide.year && (
                                                                        <>
                                                                              <span className="text-white/40">·</span>
                                                                              <span>{slide.year}</span>
                                                                        </>
                                                                  )}
                                                                  <span className="text-white/40">·</span>
                                                                  <MediaBadge type={slide.mediaType} />
                                                            </div>

                                                            {/* Action Buttons */}
                                                            <div className="flex flex-wrap items-center gap-3 pt-1 pointer-events-auto">
                                                                  <HomeAction as={Link} to={slide.watchTo} icon={PlayIcon} primary onClick={() => play("press")} className="hero-media-action">
                                                                        Watch Now
                                                                  </HomeAction>
                                                                  <HomeAction as={Link} to={slide.trailerTo} icon={TrailerIcon} onClick={() => play("press")} className="hero-media-action">
                                                                        Trailer
                                                                  </HomeAction>
                                                            </div>
                                                      </div>
                                                </div>
                                          </CarouselSlide>
                                    );
                              })}
                        </CarouselContent>

                        <HeroPagination slides={slides} />
                  </Carousel>
            </header>
      );
};

function HeroPagination({ slides }) {
      const { selectedIndex } = useCarousel();
      return (
            <div className="mt-3 sm:mt-5 flex items-center justify-between px-4 sm:px-10 md:px-16 max-w-7xl mx-auto">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-white/70 tabular-nums">
                        <span className="text-white font-bold text-sm sm:text-base">{String(selectedIndex + 1).padStart(2, "0")}</span>
                        <span className="text-white/30">/</span>
                        <span>{String(slides.length).padStart(2, "0")}</span>
                  </div>
                  <CarouselPagination light />
                  <div className="text-xs text-white/60 hidden md:flex items-center gap-2 truncate max-w-xs">
                        <span className="size-2 rounded-full bg-[#ff7949] shrink-0" />
                        <span className="truncate">{slides[selectedIndex]?.title}</span>
                  </div>
            </div>
      );
}

export default Header;
