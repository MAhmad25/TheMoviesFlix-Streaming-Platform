import { play } from "cuelume";
import { memo } from "react";
import { Link } from "react-router-dom";
import { StarIcon } from "../icons";
import MediaBadge from "./MediaBadge";
import { artworkProps } from "../../utils/artwork";

const Card = ({ eachMovie, type = "all" }) => {
      const tmdbPath = eachMovie.poster_path || eachMovie.backdrop_path || eachMovie.profile_path || null;
      const displaySrc = tmdbPath ? `https://image.tmdb.org/t/p/w500${tmdbPath}` : "/noImage.jpg";

      return (
            <Link
                  to={`/${eachMovie.media_type || type}/details/${eachMovie.id}`}
                  draggable={false}
                  onMouseEnter={() => play("whisper", { volume: 0.6 })}
                  onClick={() => play("press")}
                  className="media-card block w-full min-w-0 h-full shrink-0 rounded-xl overflow-hidden bg-[#0f0000] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ffb196]"
            >
                  <section className="w-full relative overflow-hidden sm:h-56 md:h-72 h-40">
                        <img
                              {...artworkProps}
                              loading="lazy"
                              className="w-full h-full object-cover pointer-events-none"
                              sizes="auto, 50vw"
                              srcSet={eachMovie.poster_path ? `https://image.tmdb.org/t/p/w185${tmdbPath} 185w, https://image.tmdb.org/t/p/w342${tmdbPath} 342w, ${displaySrc} 500w` : undefined}
                              src={displaySrc}
                              alt=""
                        />
                        <div
                              className="absolute inset-x-0  bottom-0 h-16 pointer-events-none"
                              style={{
                                    background: `linear-gradient(to bottom, transparent, #0f0000)`,
                              }}
                        />
                  </section>

                  <div className="px-3 pb-3 pt-1.5 flex flex-col gap-1.5">
                        {eachMovie.vote_average !== 0 && (
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                    {eachMovie.vote_average > 0 && (
                                          <span className="text-xs flex justify-center items-center font-medium tracking-tight leading-none" style={{ color: "#fefefe" }}>
                                                <StarIcon /> <h1 className="text-xl">{eachMovie.vote_average.toFixed(1)}</h1>
                                          </span>
                                    )}
                                    {eachMovie.media_type && <MediaBadge type={eachMovie.media_type} />}
                              </div>
                        )}

                        <h3 className="w-full break-words leading-snug text-sm sm:text-[1.2rem] tracking-tight" style={{ color: "#fafafa" }}>
                              {eachMovie.name || eachMovie.title || eachMovie.original_title}
                        </h3>
                  </div>
            </Link>
      );
};
export default memo(Card);
