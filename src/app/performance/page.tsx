import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CoverVideo from "@/components/CoverVideo";

export const metadata: Metadata = {
  title: "Performances",
  description:
    "Watch Bijal Barot's Kathak performances — from national festivals in India to stages across the USA — and learn Kathak or wedding choreography with Bijal Sang Kathak.",
};

type Performance = {
  title: string;
  date?: string;
  location?: string;
  description: string;
  highlights?: string[];
  videoSrc?: string; // /videos/xxx.mp4
  poster?: string;   // /collage/xxx.jpg (optional)
};

const performances: Performance[] = [
  {
    title: "On the National Stage",
    description:
      "Classical Kathak at national cultural festivals across India, including the Unity in Diversity Festival — graceful chakkars, expressive abhinaya, and powerful footwork.",
    highlights: ["Classical Kathak", "Stage presence", "Rhythm & footwork"],
    poster: "/collage/b10.jpeg",
  },
  {
    title: "Festivals & Celebrations",
    description:
      "Vibrant performances at cultural festivals and community celebrations, blending traditional Kathak with audience-friendly storytelling.",
    highlights: ["Festivals", "Folk & classical", "Community events"],
    poster: "/collage/b12.jpeg",
  },
  {
    title: "Expression & Storytelling",
    description:
      "Bringing classical stories to life through abhinaya — from Krishna-Leela productions to dance-dramas on stages across India.",
    highlights: ["Abhinaya", "Dance-drama", "Storytelling"],
    poster: "/collage/b14.jpeg",
  },
];

export default function PerformancesPage() {
  // ✅ MAIN HERO VIDEO (your current 1 video)
  // Put your current video file here:
  const heroVideoSrc = "/videos/performance-1.MP4";
  const heroPoster = "/photos/performance-poster.jpg"; // video thumbnail

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* prevents top content hiding behind fixed navbar */}
      <div className="mx-auto max-w-6xl px-4 pt-28 pb-16">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-xs tracking-[0.25em] text-amber-200/80">
            BIJAL SANG KATHAK • PERFORMANCES
          </p>

          <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl">Performances</h1>
              <p className="mt-3 max-w-2xl text-neutral-300">
                A glimpse of Bijal&apos;s stage performances — from national festivals in India to
                cultural stages across the USA. Inspired? Join a class, or have Bijal choreograph a
                dance for your wedding or event.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-full bg-amber-300 px-5 py-2.5 font-semibold text-neutral-900 hover:bg-amber-200 transition"
              >
                Register for Classes
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-semibold text-white hover:bg-white/10 transition"
              >
                Wedding &amp; Event Choreography
              </Link>
            </div>
          </div>
        </div>

        {/* HERO VIDEO + QUICK INFO */}
        <section className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          {/* Video */}
          <div className="rounded-2xl border border-white/10 bg-neutral-900/30 overflow-hidden">
            <CoverVideo
              src={heroVideoSrc}
              cover={heroPoster}
              coverAlt="Bijal Barot twirling in a red Kathak costume"
            />

            <div className="p-5 md:p-6">
              <h2 className="font-serif text-2xl">Featured Performance</h2>
              <p className="mt-2 text-sm text-neutral-300">
                A featured stage moment capturing the energy, rhythm, and elegance of Kathak.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>Classical Kathak</Badge>
                <Badge>Jaipur Gharana</Badge>
                <Badge>Chakkars</Badge>
                <Badge>Footwork</Badge>
              </div>
            </div>
          </div>

          {/* Booking card */}
          <div className="space-y-6">
            <Card title="Learn Kathak with Bijal">
              <ul className="space-y-2 text-sm text-neutral-300">
                <li>• Beginner, Intermediate &amp; Advanced levels</li>
                <li>• In-person in New Jersey &amp; online worldwide</li>
                <li>• Classes for kids, teens &amp; adults</li>
                <li>• Optional exams &amp; performance opportunities</li>
              </ul>

              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/register"
                  className="rounded-xl bg-amber-300 px-4 py-3 text-center font-semibold text-neutral-900 hover:bg-amber-200 transition"
                >
                  Register / Enquire
                </Link>

                <p className="text-xs text-neutral-400">
                  We usually reply within 24 hours.
                </p>
              </div>
            </Card>

            <Card title="Wedding &amp; Event Choreography">
              <ul className="space-y-2 text-sm text-neutral-300">
                <li>• Dances choreographed for your wedding or event</li>
                <li>• Semi-classical &amp; Kathak-based pieces</li>
                <li>• Taught step by step, at your pace</li>
              </ul>

              <div className="mt-5">
                <Link
                  href="/contact"
                  className="block rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center font-semibold text-white hover:bg-white/10 transition"
                >
                  Enquire About Choreography
                </Link>
              </div>
            </Card>
          </div>
        </section>
        {/* MORE PERFORMANCES */}
        <section className="mt-14">
          <h2 className="font-serif text-3xl">More Performances</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {performances.map((perf) => (
              <div
                key={perf.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/25"
              >
                {perf.poster && (
                  <div className="relative aspect-[4/3] bg-black">
                    <Image
                      src={perf.poster}
                      alt={perf.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-serif text-lg">{perf.title}</h3>
                  <p className="mt-1 text-xs text-neutral-400">
                    {[perf.date, perf.location].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-3 text-sm text-neutral-300">{perf.description}</p>
                  {perf.highlights && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {perf.highlights.map((h) => (
                        <Badge key={h}>{h}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-neutral-900/25 p-6">
      <h3 className="font-serif text-xl">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200">
      {children}
    </span>
  );
}
