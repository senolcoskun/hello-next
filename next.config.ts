import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Windows sunucuya taşırken node_modules kopyalamak gerekmesin diye:
  // build sonrası .next/standalone içinde kendi kendine yeten bir server.js üretilir.
  output: "standalone",

  turbopack: {
    // Ev dizinindeki yabancı lockfile'lar yüzünden Next kökü yanlış tahmin ediyordu;
    // bu da standalone çıktısını yanlış klasöre yazdırıyor.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
