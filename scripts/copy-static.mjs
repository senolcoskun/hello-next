// Standalone çıktısı `public` ve `.next/static` klasörlerini kendisi kopyalamaz.
// Bu script build sonrası onları yerine koyar; böylece .next/standalone klasörü
// tek başına Windows sunucuya kopyalanıp çalıştırılabilir olur.
// Windows'ta `cp -r` olmadığı için kopyalama Node ile yapılıyor (cross-platform).
import { cpSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const standalone = path.join(root, ".next", "standalone");

if (!existsSync(standalone)) {
  console.error(
    "[copy-static] .next/standalone yok. next.config.ts içinde output: 'standalone' ayarlı mı?",
  );
  process.exit(1);
}

cpSync(path.join(root, "public"), path.join(standalone, "public"), {
  recursive: true,
});
cpSync(
  path.join(root, ".next", "static"),
  path.join(standalone, ".next", "static"),
  { recursive: true },
);

console.log("[copy-static] public + .next/static -> .next/standalone");
