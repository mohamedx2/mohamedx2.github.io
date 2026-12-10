import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "../constants/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Portfolio`,
    short_name: "M. A. Hamroun",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#f9f9f9",
    theme_color: "#000000",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo.png", sizes: "1024x1024", type: "image/png" },
    ],
  };
}
