import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncMovieLoader, removeMovie } from "../../../store/actions/movieAction";
import { Outlet, useParams } from "react-router-dom";
import DetailSections from "../../ui/DetailSections";
import { DetailBackButton } from "../../ui/MediaActionButton";
import MediaActions from "../../ui/MediaActions";
import DetailHero from "../../ui/DetailHero";
import DetailLoader, { DetailLoadError } from "../../ui/Loaders/DetailLoader";
const MovieDetails = () => {
      const dispatch = useDispatch();

      const info = useSelector((state) => state.movie.info);
      useEffect(() => {
            const title = info?.detail?.original_title || info?.detail?.title || "Hang On ! Getting Details for The Requested Movie";
            if (title) document.title = title;
      }, [info?.detail?.original_title, info?.detail?.title]);

      const [loadError, setLoadError] = useState(false);
      const [retryToken, setRetryToken] = useState(0);
      const { id } = useParams();
      useEffect(() => {
            const controller = new AbortController();
            setLoadError(false);
            dispatch(asyncMovieLoader(id, controller.signal)).catch(() => {
                  if (!controller.signal.aborted) {
                        controller.abort();
                        setLoadError(true);
                  }
            });
            return () => {
                  controller.abort();
                  dispatch(removeMovie());
            };
      }, [id, retryToken, dispatch]);

      return (
            <>
                  {info ? (
                        <section className="w-full   [background-image:var(--bg-gradient)] relative overflow-x-hidden  bg-bottom ">
                              <DetailBackButton />
                              <section className="overflow-x-hidden relative overflow-hidden w-full min-h-screen ">
                                    <DetailHero detail={info.detail} mediaType="movie">
                                          <MediaActions mediaId={id} title={info.detail.title || info.detail.original_title} watchTo="watch" />
                                    </DetailHero>
                                    <section className="detail-supporting-content px-4 sm:px-5 pb-36 sm:pb-44 text-white w-full font-primary">
                                          <DetailSections key={id} credits={info.castBy} reviews={info.reviews} recommendations={info.recommendedMovies} type="movie" />
                                    </section>
                                    <Outlet />
                              </section>
                        </section>
                  ) : (
                                    loadError ? <DetailLoadError onRetry={() => setRetryToken((token) => token + 1)} /> : <DetailLoader />
                  )}
            </>
      );
};

export default MovieDetails;
