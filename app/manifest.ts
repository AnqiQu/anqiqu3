import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anqi Qu",
    short_name: "Anqi Qu",
    description:
      "Hello! This is Anqi Qu's personal website",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.png?v=circle",
        type: "image/png",
        sizes: "128x128",
      },
      {
        src: "/apple-touch-icon.png?v=circle",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  };
}
