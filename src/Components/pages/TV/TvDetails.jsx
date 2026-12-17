import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncTvLoader, removeTv } from "../../../store/actions/tvAction";
import { Outlet, useParams } from "react-router-dom";
import DetailSections from "../../ui/DetailSections";
import { DetailBackButton } from "../../ui/MediaActionButton";
import DetailLoader, { DetailLoadError } from "../../ui/Loaders/DetailLoader";
import TVSeasonModal from "./TVSeasonModal";
import MediaActions from "../../ui/MediaActions";
import DetailHero from "../../ui/DetailHero";
import PerspectiveCarousel from "../../ui/perspective-carousel";

function SeasonPicker({ detail, firstSeason, openSeason }) {
      if (!detail.seasons?.length) return null;
      return (
            <div className="detail-content-section w-full md:flex md:justify-center rounded-md md:items-center md:flex-col">
                  <h2 className="text-white text-left md:text-center text-2xl md:text-3xl lg:text-4xl font-bold font-primary leading-none">Watch a Season</h2>
                  <div className="mt-2 h-[420px] sm:h-[460px] md:h-[480px] w-full max-w-5xl mx-auto">
                        <PerspectiveCarousel
                              items={detail.seasons.map((season) => {
                                    const poster = season.poster_path ? `https://image.tmdb.org/t/p/w500${season.poster_path}` : (detail.poster_path ? `https://image.tmdb.org/t/p/w500${detail.poster_path}` : '/noImage.jpg');
                                    const title = season.name || `Season ${season.season_number}`;
                                    const count = Number(season.episode_count) || 0;
                                    const year = season.air_date?.slice(0, 4);
                                    return {
                                          src: poster,
                                          title,
                                          alt: title,
                                          subtitle: `${count} ${count === 1 ? 'episode' : 'episodes'}${year ? ' · ' + year : ''}`,
                                          season,
                                    };
                              })}
                              defaultActiveIndex={Math.max(detail.seasons.indexOf(firstSeason), 0)}
                              onItemClick={(item) => openSeason(item.season)}
                              slideWidth={250}
                              rotationStep={45}
                        />
                  </div>
            </div>
      );
}

const TvDetails = () => {
      const [selectedSeason, setSelectedSeason] = useState(null);
      const [seasonModalOpen, setSeasonModalOpen] = useState(false);
      const openSeason = useCallback((season) => {
            if (!season) return;
            setSelectedSeason(season);
            setSeasonModalOpen(true);
      }, []);
      const closeSeason = useCallback(() => setSeasonModalOpen(false), []);
      const dispatch = useDispatch();
      const info = useSelector((state) => state.tv.info);
      const firstSeason = info?.detail?.seasons?.find((season) => season.season_number > 0 && season.episode_count > 0) || info?.detail?.seasons?.find((season) => season.episode_count > 0);
      const [loadError, setLoadError] = useState(false);
      const [retryToken, setRetryToken] = useState(0);
      useEffect(() => {
            const title = info?.detail?.name || info?.detail?.original_name || "Hang On ! Getting Details for The Requested TV Series";
            if (title) document.title = title;
      }, [info?.detail?.name, info?.detail?.original_name]);
      const { id } = useParams();
      useEffect(() => {
            const controller = new AbortController();
            setLoadError(false);
            setSeasonModalOpen(false);
            dispatch(asyncTvLoader(id, controller.signal)).catch(() => {
                  if (!controller.signal.aborted) {
                        controller.abort();
                        setLoadError(true);
                  }
            });
            return () => {
                  controller.abort();
                  dispatch(removeTv());
            };
      }, [id, retryToken, dispatch]);
      return (
            <>
                  {info ? (
                        <section className="w-full overflow-x-hidden bg-bottom [background-image:var(--bg-gradient)]">
                              <TVSeasonModal open={seasonModalOpen} onClose={closeSeason} season={selectedSeason} mediaId={id} title={info.detail.name || info.detail.original_name} seriesTrailer={info.videoLink} />
                              <DetailBackButton />
                              <section className="overflow-x-hidden relative overflow-hidden w-full min-h-screen">
                                    <DetailHero detail={info.detail} mediaType="tv">
                                          <MediaActions mediaId={id} mediaType="tv" title={info.detail.name || info.detail.original_name} showWatch={Boolean(firstSeason)} onWatch={() => openSeason(firstSeason)} season={firstSeason?.season_number ?? 1} />
                                    </DetailHero>
                                    <section className="detail-supporting-content px-4 sm:px-5 pb-36 sm:pb-44 text-white w-full font-primary">
                                          <SeasonPicker detail={info.detail} firstSeason={firstSeason} openSeason={openSeason} />
                                          <DetailSections key={id} credits={info.castBy} reviews={info.reviews} recommendations={info.recommendedTv} type="tv" />
                                    </section>
                                    <Outlet />
                              </section>
                        </section>
                  ) : loadError ? (
                        <DetailLoadError onRetry={() => setRetryToken((token) => token + 1)} />
                  ) : (
                        <DetailLoader />
                  )}
            </>
      );
};

export default TvDetails;
