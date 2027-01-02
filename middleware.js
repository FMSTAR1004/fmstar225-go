const TARGETS = [
  "https://rhl9j6fdefvh6.space.mcode.io/",
  "https://fmstar225.pages.dev/",
  "https://fmstar1004.github.io/fmstar219/",
  "https://fmstar225-2448f9.gitlab.io/",
  "https://fmstar1004-v237.web.app",
  "https://fmstar225.vercel.app/",
  "https://parallel-design-delight.lovable.app/",
  "https://keen-dodol-e4e9d4.netlify.app/",
  "https://glacier-brush-aqbwf.ship.place/",
  "https://fmstar.bolt.host/"
];

export default function middleware() {
  const target = TARGETS[Math.floor(Math.random() * TARGETS.length)];
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      Pragma: "no-cache",
      Expires: "0"
    }
  });
}

export const config = { matcher: "/:path*" };
