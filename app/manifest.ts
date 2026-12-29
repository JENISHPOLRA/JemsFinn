import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Jemsfinn", short_name: "Jemsfinn", start_url: "/", display: "standalone",
    background_color: "#eaf4f7", theme_color: "#eaf4f7", icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }] };
}
