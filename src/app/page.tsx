import Link from "next/link";
import {
  MapPin,
  Globe,
  Users,
  GraduationCap,
  Sparkles,
  Award,
} from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import Reveal from "@/components/Reveal";

const WHATSAPP_NUMBER = "17329551883";
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'd like to enquire about Bijalsangnaach Kathak classes."
)}`;

const BATCH_HIGHLIGHTS = [
  { icon: MapPin, text: "In-Person Classes in New Jersey" },
  { icon: Globe, text: "Online Classes Available Worldwide" },
  { icon: Users, text: "For Kids, Teens & Adults" },
  { icon: GraduationCap, text: "Beginner to Advanced Levels" },
  { icon: Sparkles, text: "Optional Examination & Performance Opportunities" },
];

const CREDENTIALS = [
  "National Balshree Award Recipient (New Delhi)",
  "Kathak Gold Medalist",
  "Disciple of the Jaipur Gharana Tradition",
  "Performed before Prime Minister Narendra Modi at the Kutch Rann Utsav",
  "Honoured by Prime Minister Narendra Modi",
  "Featured Artist on Sony TV's Boogie Woogie Kids Championship",
];

const TESTIMONIALS = [
  {
    quote:
      "My daughter has been going to Bijal's class for over a year now and she just loves it. Bijal is so patient with the kids, but she also makes sure they learn it properly instead of just copying steps. We've seen a big difference in her.",
    name: "Jessica Turner",
    role: "Parent, In-Person Batch (NJ, USA)",
  },
  {
    quote:
      "I joined the online adult batch as a total beginner and honestly I was nervous. But Bijal goes at a pace that works for everyone, and now I really look forward to my classes every week.",
    name: "Ananya Mehta",
    role: "Adult Student, Online Batch (Mumbai, India)",
  },
  {
    quote:
      "My daughter was really shy when she started. Now she's practicing her footwork at home all the time! Bijal is strict when she needs to be but so loving with the girls. So happy we found her.",
    name: "Priya Patel",
    role: "Parent, In-Person Batch (NJ, USA)",
  },
  {
    quote:
      "We're in Ahmedabad and I wasn't sure online Kathak would work for my daughter. But Bijal corrects every small detail and gives her so much attention, it feels just like an in-person class.",
    name: "Kavita Desai",
    role: "Parent, Online Batch (Ahmedabad, India)",
  },
];

const FEATURES = [
  {
    icon: Award,
    title: "National Award-Winning Training",
    desc: "Learn from a National Balshree awardee, World Record holder, and Gold Medalist, trained in the Jaipur Gharana tradition.",
  },
  {
    icon: Globe,
    title: "In-Person or Online",
    desc: "Join in-person in New Jersey, or attend live online classes from anywhere in the world.",
  },
  {
    icon: Users,
    title: "Every Age, Every Level",
    desc: "Structured batches for kids, teens, and adults — from complete beginners to advanced dancers.",
  },
  {
    icon: Sparkles,
    title: "Beyond the Classroom",
    desc: "Optional exams and real performance opportunities for students who want to take it further.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <HeroVideo
        name="Bijalsangnaach"
        subtitle="National Award-Winning International Kathak Performer & Academy"
        ctaHref="/about"
        ctaLabel="Know More"
        mobileClip={{ src: "/videos/hero/mobile.mp4", poster: "/videos/hero/mobile-poster.jpg" }}
        desktopClips={[
          { src: "/videos/hero/panel-1.mp4", poster: "/videos/hero/panel-1-poster.jpg" },
          { src: "/videos/hero/panel-2.mp4", poster: "/videos/hero/panel-2-poster.jpg" },
          { src: "/videos/hero/panel-3.mp4", poster: "/videos/hero/panel-3-poster.jpg" },
        ]}
      />

      {/* NEW BATCHES BANNER */}
      <Reveal>
      <section className="border-y border-amber-300/15 bg-gradient-to-b from-amber-300/[0.06] to-transparent">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
              Now Enrolling
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl">
              New Kathak Batches Open!
            </h2>
          </div>

          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {BATCH_HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
              >
                <Icon className="h-5 w-5 flex-shrink-0 text-amber-300" />
                <span className="text-sm text-neutral-100 sm:text-[15px]">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full bg-amber-300 px-8 py-3 font-semibold text-black transition hover:bg-amber-200"
            >
              Register / Enquire Now
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Message us on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-neutral-400">
            Message us directly for batch timings and availability — we&apos;ll match a schedule to your timezone.
          </p>
        </div>
      </section>
      </Reveal>

      {/* CREDENTIALS STRIP */}
      <Reveal>
      <section className="border-b border-white/10 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-xs text-neutral-300 sm:text-sm">
            {CREDENTIALS.map((c) => (
              <span key={c} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-amber-300" />
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* WHY TRAIN WITH US */}
      <Reveal>
      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
            Why Bijalsangnaach
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl">
            Classical Training, Personally Guided
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/40 bg-black/40">
                <Icon className="h-5 w-5 text-amber-300" />
              </div>
              <h3 className="mt-4 font-serif text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{desc}</p>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      {/* TESTIMONIALS */}
      <Reveal>
      <section className="border-t border-white/10 bg-black/30">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
              Testimonials
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              What Parents &amp; Students Say
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {TESTIMONIALS.map(({ quote, name, role }) => (
              <div
                key={name}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-7"
              >
                <p className="text-sm leading-relaxed text-neutral-200 md:text-[15px]">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-5">
                  <p className="font-serif text-base text-neutral-100">{name}</p>
                  <p className="text-xs text-amber-200/70">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* FINAL CTA */}
      <Reveal>
      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-6">
        <div className="rounded-3xl border border-amber-300/20 bg-gradient-to-br from-amber-300/10 via-white/5 to-transparent p-8 text-center md:p-14">
          <h2 className="font-serif text-2xl md:text-4xl">
            Ready to begin your Kathak journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-300 md:text-base">
            Submit the registration form and we&apos;ll personally reach out with everything
            you need to get started.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full bg-amber-300 px-8 py-3 font-semibold text-black transition hover:bg-amber-200"
            >
              Register / Enquire
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Learn About Bijal
            </Link>
          </div>
        </div>
      </section>
      </Reveal>
    </main>
  );
}
