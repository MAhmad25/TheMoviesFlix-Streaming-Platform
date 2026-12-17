import { useEffect, useState } from "react";
import { Card, PageSkeleton, CastLoader } from "../../ui/index";
import api from "../../../utils/axios";
import InfiniteScroll from "react-infinite-scroll-component";

const PeoplePage = () => {
      const [popularPeople, setPopularPeople] = useState([]);
      const [page, setPage] = useState(1);
      document.title = "Trending Celebrities";
      const [hasMore, setHasMore] = useState(true);

      useEffect(() => {
            const controller = new AbortController();
            api.get(`trending/person/day?page=${page}`, { signal: controller.signal })
                  .then(({ data }) => {
                        if (controller.signal.aborted) return;
                        setPopularPeople((people) => {
                              const seen = new Set(people.map((person) => person.id));
                              return [...people, ...data.results.filter((person) => !seen.has(person.id))];
                        });
                        setHasMore(page < data.total_pages);
                  })
                  .catch((error) => {
                        if (!controller.signal.aborted) console.error(error);
                  });
            return () => controller.abort();
      }, [page]);

      return (
            <>
                  {popularPeople.length ? (
                        <div className="overflow-x-hidden [background-image:var(--bg-gradient)] w-full min-h-dvh pb-28">
                              <span className="flex flex-wrap px-5 py-5 gap-4 items-center">
                                    <h1 className="text-2xl tracking-tighter sm:text-3xl md:text-4xl leading-none text-white">Trending Celebrities</h1>
                              </span>
                              <InfiniteScroll hasMore={hasMore} next={() => setPage((current) => current + 1)} loader={<CastLoader />} dataLength={popularPeople.length}>
                                    <div className="media-grid px-3 w-full gap-3 md:gap-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 min-[1260px]:grid-cols-5">{popularPeople.map((eachPeople) => <Card type="person" key={eachPeople.id} eachMovie={eachPeople} />)}</div>
                              </InfiniteScroll>
                        </div>
                  ) : (
                        <PageSkeleton />
                  )}
            </>
      );
};

export default PeoplePage;
