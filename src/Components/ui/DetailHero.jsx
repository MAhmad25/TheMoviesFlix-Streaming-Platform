import ExpandableText from "./ExpandableText";
import { StarIcon } from "../icons";
import { formatReleaseDate } from "../../utils/releaseDate";
import { artworkProps } from "../../utils/artwork";

const posterBase = "https://image.tmdb.org/t/p/w500";
const backdropBase = "https://image.tmdb.org/t/p/w780";

function DetailArtwork({ detail, title }) {
      const posterPath = detail.poster_path || detail.backdrop_path;
      const backdropPath = detail.backdrop_path || detail.poster_path;
      const posterSrc = posterPath ? `${posterBase}${posterPath}` : "/noImage.jpg";
      const backdropSrc = backdropPath ? `${backdropBase}${backdropPath}` : "/noImage.jpg";
      return (
            <div className="detail-hero__artwork">
                  <picture>
                        <source media="(max-width: 640px)" srcSet={backdropSrc} />
                        <img {...artworkProps} className="detail-hero__image" src={posterSrc} alt={posterPath ? `Poster for ${title}` : "No poster available"} width="500" height="750" />
                  </picture>
            </div>
      );
}

function durationLabel(detail, isTV) {
      const runtime = Number(detail.runtime);
      return isTV
            ? `${detail.number_of_seasons || 0} ${detail.number_of_seasons === 1 ? "season" : "seasons"}${detail.number_of_episodes ? ` · ${detail.number_of_episodes} episodes` : ""}`
            : runtime > 0 ? `${Math.floor(runtime / 60)}h ${runtime % 60}m` : null;
}

function DetailRating({ detail, isTV }) {
      const rating = Number(detail.vote_average) || 0;
      const votes = (detail.vote_count || 0).toLocaleString();
      return (
            <div className="detail-hero__rating" aria-label={`${rating.toFixed(1)} out of 10, ${votes} votes`}>
                  <span className="detail-hero__score">
                        <StarIcon className="shrink-0" />
                        {rating.toFixed(1)}
                        <span className="detail-hero__scale">/10</span>
                  </span>
                  <span className="detail-hero__votes">{votes} votes</span>
                  {isTV && detail.status && <span className="detail-hero__status">{detail.status}</span>}
            </div>
      );
}

export default function DetailHero({ detail, mediaType = "movie", children }) {
      const isTV = mediaType === "tv";
      const title = isTV ? detail.name || detail.original_name : detail.title || detail.original_title;
      const releaseDate = isTV ? detail.first_air_date : detail.release_date;
      const dateLabel = formatReleaseDate(releaseDate);
      const overview = detail.overview || "No overview is available for this title yet.";
      const hasLongOverview = overview.length > 90;

      const duration = durationLabel(detail, isTV);

      return (
            <header className="detail-hero">
                  <DetailArtwork detail={detail} title={title} />

                  <div className="detail-hero__content">
                        <div className="detail-hero__headline">
                              <h1 className="detail-hero__title">{title}</h1>
                              {detail.tagline && <p className="detail-hero__tagline">{detail.tagline}</p>}
                              {dateLabel && (
                                    <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-white/70">
                                          {isTV ? "First aired" : "Release date"}
                                          <time className="font-semibold text-[#ffb196]" dateTime={releaseDate}>{dateLabel}</time>
                                    </p>
                              )}

                              <div className="detail-hero__tags" aria-label="Title information">
                                    {duration && <span className="detail-hero__meta">{duration}</span>}
                                    {detail.genres?.map((genre) => (
                                          <div className="detail-hero__meta" key={genre.id}>
                                                {genre.name}
                                          </div>
                                    ))}
                              </div>

                              <DetailRating detail={detail} isTV={isTV} />
                        </div>

                        {hasLongOverview ? (
                              <ExpandableText title="Overview">{overview}</ExpandableText>
                        ) : (
                              <div className="detail-hero__synopsis"><p>{overview}</p></div>
                        )}
                  </div>

                  {children}
            </header>
      );
}
