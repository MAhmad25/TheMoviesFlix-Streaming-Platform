import { useRef } from "react";
import Card from "./Card";

export default function Slider({ trendingMovie, type = "movie" }) {
      const drag = useRef(null);

      // Touch and trackpads scroll natively. Capture a mouse drag only after it becomes a drag.
      const startDrag = (event) => {
            if (event.pointerType === "mouse" && event.button === 0) {
                  drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
            }
      };
      const moveDrag = (event) => {
            if (!drag.current || event.buttons !== 1 || event.pointerType !== "mouse") return;
            const rail = event.currentTarget;
            const delta = event.clientX - drag.current.x;
            if (!rail.hasPointerCapture(event.pointerId)) {
                  if (Math.abs(delta) < 5) return;
                  rail.setPointerCapture(event.pointerId);
            }
            rail.scrollLeft = drag.current.left - delta;
      };

      return (
            <div
                  className="-mx-5 flex gap-5 overflow-x-auto overscroll-x-contain px-5 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  onPointerDown={startDrag}
                  onPointerMove={moveDrag}
                  onPointerUp={() => (drag.current = null)}
                  onPointerCancel={() => (drag.current = null)}
            >
                  {trendingMovie?.map((eachMovie, index) => (
                        <div key={`${eachMovie.media_type || type}-${eachMovie.id ?? index}`} className="shrink-0 w-44 md:w-56">
                              <Card type={type} eachMovie={eachMovie} />
                        </div>
                  ))}
            </div>
      );
}
