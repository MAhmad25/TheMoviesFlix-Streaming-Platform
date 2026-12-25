import { useMemo, useState } from "react";
import useFullScreen from "../../hooks/useFullScreen";
import { useNavigate, useParams } from "react-router-dom";
import { GlassCloseButton } from "../ui/MediaActionButton";
import { getStreamProvider, getStreamUrl, setStreamProvider, STREAM_PROVIDERS } from "../../utils/streamProvider";

const Stream = ({ category }) => {
      useFullScreen();
      const { id, season, seasonID } = useParams();
      const navigate = useNavigate();
      const [provider, setProvider] = useState(() => getStreamProvider());
      const url = useMemo(
            () => getStreamUrl({ category, id, season, episode: seasonID, provider }),
            [category, id, season, seasonID, provider],
      );

      const selectProvider = (nextProvider) => {
            setProvider(setStreamProvider(nextProvider));
      };

      return (
            <section
                  style={{
                        backgroundImage: "radial-gradient(transparent 1px, #14120b 1px)",
                        backgroundSize: "3px 3px",
                        backdropFilter: "brightness(1) blur(10px)",
                  }}
                  className="w-full fixed no-scroll inset-0 z-[90]  h-[92dvh] md:h-screen  flex justify-center items-center"
            >
                  <div className="stream-provider-bar">
                        <span className="stream-provider-label">Source</span>
                        <div className="stream-provider-options" role="radiogroup" aria-label="Streaming provider">
                              {STREAM_PROVIDERS.map((item) => (
                                    <button
                                          key={item.id}
                                          type="button"
                                          role="radio"
                                          aria-checked={provider === item.id}
                                          className="stream-provider-option"
                                          onClick={() => selectProvider(item.id)}
                                    >
                                          {item.name}
                                    </button>
                              ))}
                        </div>
                  </div>
                  <GlassCloseButton onClick={() => navigate(-1)} aria-label="Close player" className="overlay-close" />
                  <iframe
                        key={`${provider}:${url}`}
                        referrerPolicy="origin"
                        title="Stream Player"
                        src={url}
                        width={"95%"}
                        height={"95%"}
                        allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        style={{ border: "none" }}
                  ></iframe>
            </section>
      );
};

export default Stream;
