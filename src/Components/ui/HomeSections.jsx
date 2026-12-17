import { useEffect, useState } from "react";
import api from "../../utils/axios";
import { completeHomeLoad } from "../../utils/initialLoad";
import Slider from "./Slider";
const HomeSections = ({ url, sectionName, loadKey }) => {
      const [data, setData] = useState([]);
      useEffect(() => {
            const controller = new AbortController();
            (async () => {
                  try {
                        const { data } = await api.get(url, { signal: controller.signal });
                        if (controller.signal.aborted) return;
                        setData(data.results);
                  } catch (error) {
                        if (!controller.signal.aborted) console.log(error.message);
                  } finally {
                        if (loadKey && !controller.signal.aborted) completeHomeLoad(loadKey);
                  }
            })();
            return () => controller.abort();
      }, [url, loadKey]);

      return (
            <section className="w-full sm:mb-10 relative  px-5">
                  <div className="flex w-full min-w-0 mb-3 justify-center items-center">
                        <span className="min-w-0 flex-1 border-dotted border-[1px] border-gray-400"></span>
                        <h1 className="sm:text-3xl text-center text-[#fefefe] text-xl">{sectionName}</h1>
                        <span className="min-w-0 flex-1 border-dotted border-[1px] border-gray-400"></span>
                  </div>
                  <Slider trendingMovie={data} />
            </section>
      );
};

export default HomeSections;
