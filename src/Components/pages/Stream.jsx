import useFullScreen from "../../hooks/useFullScreen";
import { useNavigate, useParams } from "react-router-dom";
import { GlassCloseButton } from "../ui/MediaActionButton";
import { getStreamUrl } from "../../utils/streamProvider";
const Stream = ({ category }) => {
      useFullScreen();
      const { id, season, seasonID } = useParams();
      const navigate = useNavigate();
      const url = getStreamUrl({ category, id, season, episode: seasonID });
      return (
            <section
                  style={{
                        backgroundImage: "radial-gradient(transparent 1px, #14120b 1px)",
                        backgroundSize: "3px 3px",
                        backdropFilter: "brightness(1) blur(10px)",
                  }}
                  className="w-full fixed no-scroll inset-0 z-[90]  h-[92dvh] md:h-screen  flex justify-center items-center"
            >
                  <GlassCloseButton onClick={() => navigate(-1)} aria-label="Close player" className="overlay-close" />
                  <iframe
                        referrerPolicy="origin"
                        title="Stream Player"
                        src={url}
                        width={"95%"}
                        height={"95%"}
                        allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation"
                        style={{ border: "none" }}
                  ></iframe>
            </section>
      );
};

export default Stream;
