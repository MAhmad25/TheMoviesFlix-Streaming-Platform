import { motion } from "motion/react";
import { CameraIcon } from "../../icons";

const ImageLoader = () => {
      return (
            <motion.div
                  exit={{
                        opacity: [0, 1, 1],
                        filter: ["brightness(1) blur(20px)", "brightness(2) blur(10px)", "brightness(1) blur(0px)"],
                        y: [0, -8, 0],
                  }}
                  transition={{
                        duration: 0.6,
                        times: [0, 0.1, 1],
                        ease: "easeInOut",
                  }}
                  style={{ willChange: "filter, opacity, transform" }}
                  className="w-full h-full rounded-lg shadow animate-pulse"
            >
                  <div className="flex items-center pointer-events-none justify-center w-full h-full [background-image:var(--bg-gradient)] rounded">
                        <CameraIcon size={40} className="text-white" />
                  </div>
            </motion.div>
      );
};

export default ImageLoader;
