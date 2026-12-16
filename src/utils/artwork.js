// Let the glass sample the original image. Retry normally if the CDN only allows display.
export const artworkProps = {
      crossOrigin: "anonymous",
      decoding: "async",
      onError({ currentTarget }) {
            if (currentTarget.crossOrigin) currentTarget.removeAttribute("crossorigin");
      },
};
