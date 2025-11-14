import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // gera HTML estático em /out
  images: { unoptimized: true }, // habilita <Image> sem loader/opt
  trailingSlash: true, // evita 404 em host estático
};

export default nextConfig;
