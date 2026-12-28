import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Polarbear Finance", short_name: "Polarbear", start_url: "/", display: "standalone",
    background_color: "#16151e", theme_color: "#16151e", icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }] };
}
