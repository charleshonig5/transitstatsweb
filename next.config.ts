import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the default every image uses; 60 is the city pages' hero photos
    // alone (cities/[city]/page.tsx), which sit under a dark fade.
    qualities: [60, 75],
  },
  // The About page is gone (2026-11-23): old links land on the home page.
  // The Contact page is a pop-up now (2026-11-23): old links land on the
  // home page with the pop-up open (components/ContactDialog reads ?contact).
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/contact", destination: "/?contact", permanent: true },
    ];
  },
};

export default nextConfig;
