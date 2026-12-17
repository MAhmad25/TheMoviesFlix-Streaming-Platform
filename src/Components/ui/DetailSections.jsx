import { useState } from "react";
import { Carousel, CarouselContent, CarouselIndicator, CarouselItem, CarouselNavigation } from "./DetailCarousel";
import Exclude from "./Exclude";
import Review from "./Review";
import Card from "./Card";
import MediaActionButton from "./MediaActionButton";

function Credits({ people, crew = false }) {
      if (!people.length) return null;
      return (
            <div className={crew ? "detail-content-section mt-8 border-b-[0.5px] border-zinc-300/70 pb-5 w-full" : "detail-content-section w-full mt-10"}>
                  <h2 className="text-white text-2xl md:text-center md:text-4xl min-[961px]:text-5xl font-bold font-primary leading-none">{crew ? "Crew" : "Cast"}</h2>
                  <Carousel className="mt-6">
                        <CarouselContent>
                              {people.map((person) => (
                                    <CarouselItem key={person.credit_id ?? person.cast_id ?? `${person.id}-${person.job || person.character}`} className="w-1/3 px-1.5 sm:w-1/4 sm:px-2 md:w-1/5 xl:w-1/6">
                                          <Exclude eachActor={person} />
                                    </CarouselItem>
                              ))}
                        </CarouselContent>
                        <CarouselNavigation />
                        <CarouselIndicator />
                  </Carousel>
            </div>
      );
}

export default function DetailSections({ credits, reviews, recommendations, type }) {
      const [expanded, setExpanded] = useState(false);
      return (
            <>
                  <Credits people={credits.cast.slice(0, type === "tv" ? 12 : 9)} />
                  <Credits people={credits.crew.slice(0, 9)} crew />
                  {reviews.length !== 0 && (
                        <div className="detail-content-section mt-8 border-b-[0.5px] relative border-zinc-300/70 pb-5 w-full">
                              <div className="detail-reviews__header">
                                    <h2 className="text-white text-2xl md:text-4xl min-[961px]:text-5xl font-bold font-primary">Reviews</h2>
                                    <p className="text-white text-sm md:text-lg">{reviews.length} comments</p>
                              </div>
                              <Carousel className="mt-4">
                                    <CarouselContent>
                                          {reviews.map((eachReview) => (
                                                <CarouselItem key={eachReview.id} className="h-[260px] w-[85%] px-1.5 sm:w-[60%] sm:px-2 md:h-[320px] md:w-[55%] lg:w-[45%] xl:w-[38%]">
                                                      <Review review={eachReview} />
                                                </CarouselItem>
                                          ))}
                                    </CarouselContent>
                                    <CarouselNavigation />
                                    <CarouselIndicator />
                              </Carousel>
                        </div>
                  )}
                  {recommendations.length > 0 && (
                        <div className="detail-content-section mt-8 overflow-x-hidden mb-20 w-full">
                              <h2 className="text-white text-2xl md:text-3xl min-[961px]:text-5xl md:my-10 font-bold font-primary leading-none">Similar {type === "tv" ? "TV Series" : "Movies"}</h2>
                              <div className="media-grid recommendations-grid mt-5 sm:mt-3 w-full grid grid-cols-2 lg:grid-cols-3 min-[1250px]:grid-cols-4 gap-3 md:gap-6 items-stretch">
                                    {(expanded ? recommendations : recommendations.slice(0, 12)).map((item) => (
                                          <Card key={item.id} type={type} eachMovie={item} />
                                    ))}
                              </div>
                              {recommendations.length > 12 && (
                                    <div className="mt-3 flex justify-center">
                                          <MediaActionButton onClick={() => setExpanded((value) => !value)}>
                                                {expanded ? "Show fewer" : `Show all ${recommendations.length}`}
                                          </MediaActionButton>
                                    </div>
                              )}
                        </div>
                  )}
            </>
      );
}
