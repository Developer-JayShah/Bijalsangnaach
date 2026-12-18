"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Category = "All" | "Performances" | "Classes" | "Awards";

type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
};

const ITEMS: GalleryItem[] = [
  { src: "/collage/b1.jpg", alt: "Bijal Barot performing Kathak on stage in a red and cream costume", category: "Performances" },
  { src: "/collage/b2.jpeg", alt: "Bijal Barot performing Kathak in a turquoise costume on a lit stage", category: "Performances" },
  { src: "/collage/b3.jpeg", alt: "Bijal Barot mid-spin in a turquoise Kathak costume on stage", category: "Performances" },
  { src: "/collage/b4.jpeg", alt: "Group Kathak performance at Chhattisgarh Rajyotsav 2018", category: "Performances" },
  { src: "/collage/b5.jpeg", alt: "Bijal Barot twirling in a black and gold Kathak costume", category: "Performances" },
  { src: "/collage/b6.jpeg", alt: "Bijal Barot with fellow dancers in a group Kathak pose on stage", category: "Performances" },
  { src: "/collage/b7.jpeg", alt: "Kathak performance on stage under colorful lights", category: "Performances" },
  { src: "/collage/b8.jpeg", alt: "Bijal Barot performing Kathak on stage in a traditional costume", category: "Performances" },
  { src: "/collage/b9.jpeg", alt: "Bijal Barot twirling in a red Kathak costume on a decorated set", category: "Performances" },
  { src: "/collage/b10.jpeg", alt: "Bijal Barot performing Kathak at the Unity in Diversity national cultural festival", category: "Performances" },
  { src: "/collage/b11.jpeg", alt: "Bijal Barot posing in a yellow and white Kathak costume", category: "Performances" },
  { src: "/collage/b12.jpeg", alt: "Bijal Barot dancing in a blue costume at a festival performance", category: "Performances" },
  { src: "/collage/b13.jpeg", alt: "Bijal Barot performing on stage in a colorful traditional costume", category: "Performances" },
  { src: "/collage/b14.jpeg", alt: "Bijal Barot performing expressive abhinaya on stage", category: "Performances" },
  { src: "/collage/b15.jpg", alt: "Bijal Barot dancing Kathak in a red costume", category: "Performances" },
  { src: "/collage/b16.jpg", alt: "Bijal Barot mid-twirl in a red and yellow costume", category: "Performances" },
  { src: "/collage/b17.jpg", alt: "Bijal Barot dancing in a pink and yellow costume in front of a Krishna backdrop", category: "Performances" },
  { src: "/collage/b18.jpg", alt: "Bijal Barot in a pink Kathak costume with a flowing skirt", category: "Performances" },
  { src: "/collage/b19.jpg", alt: "Bijal Barot posing with fellow Kathak dancers", category: "Performances" },
  { src: "/collage/b20.jpg", alt: "Bijal Barot performing in a red costume on a floral stage", category: "Performances" },

  { src: "/collage/class-1.png", alt: "Young students dancing at home during an online Kathak class", category: "Classes" },
  { src: "/collage/class-2.png", alt: "Kathak students practicing hand movements in class", category: "Classes" },
  { src: "/collage/class-3.png", alt: "Students practicing Kathak together in a class", category: "Classes" },
  { src: "/collage/class-4.png", alt: "Kathak students in white costumes practicing outdoors", category: "Classes" },
  { src: "/collage/class-5.png", alt: "Online Kathak class on Zoom with students on screen", category: "Classes" },
  { src: "/collage/class-6.png", alt: "Kathak students practicing in a dance studio", category: "Classes" },

  { src: "/collage/award-1.jpeg", alt: "Bijal Barot receiving an award on stage", category: "Awards" },
  { src: "/collage/award-2.jpeg", alt: "Bijal Barot being honored on stage with a plaque", category: "Awards" },
  { src: "/collage/award-3.jpeg", alt: "Bijal Barot accepting a memento at an award ceremony", category: "Awards" },
  { src: "/collage/award-4.jpeg", alt: "Award ceremony on a large stage", category: "Awards" },
  { src: "/collage/award-5.jpeg", alt: "Newspaper clipping of Bijal Barot receiving a prize", category: "Awards" },
  { src: "/collage/award-6.jpeg", alt: "Newspaper feature photo of Bijal Barot dancing", category: "Awards" },
  { src: "/collage/award-7.jpeg", alt: "Young Bijal Barot receiving a certificate", category: "Awards" },
  { src: "/collage/award-8.jpeg", alt: "Bijal Barot receiving a certificate from guests", category: "Awards" },
  { src: "/collage/award-9.jpeg", alt: "Bijal Barot receiving a framed award", category: "Awards" },
  { src: "/collage/award-10.jpeg", alt: "Bijal Barot being felicitated at a ceremony", category: "Awards" },
  { src: "/collage/award-11.jpeg", alt: "Bijal Barot receiving an award at a Rotary Club Nadiad event", category: "Awards" },
  { src: "/collage/award-12.jpeg", alt: "Bijal Barot receiving a trophy", category: "Awards" },
  { src: "/collage/award-13.jpeg", alt: "Bijal Barot holding a framed award", category: "Awards" },
  { src: "/collage/award-14.jpeg", alt: "Bijal Barot receiving an award from a guest of honor", category: "Awards" },
  { src: "/collage/award-15.jpeg", alt: "Bijal Barot honored at a state award ceremony", category: "Awards" },
  { src: "/collage/award-16.jpeg", alt: "Bijal Barot receiving a framed certificate", category: "Awards" },
  { src: "/collage/award-17.jpeg", alt: "Bijal Barot receiving blessings and an award", category: "Awards" },
  { src: "/collage/award-18.jpeg", alt: "Bijal Barot being honored at Sardar Patel Bal Bhavan, Nadiad", category: "Awards" },
  { src: "/collage/award-19.jpeg", alt: "Bijal Barot receiving the National Bal Shree Honour (2009)", category: "Awards" },
  { src: "/collage/award-20.jpeg", alt: "Bijal Barot receiving an award at a ceremony", category: "Awards" },
  { src: "/collage/award-21.png", alt: "Close-up of Bijal Barot receiving an award", category: "Awards" },
];

const TABS: Category[] = ["All", "Performances", "Classes", "Awards"];

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function GalleryPage() {
  const [tab, setTab] = useState<Category>("All");
  const [open, setOpen] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (tab === "All") return ITEMS;
    return ITEMS.filter((i) => i.category === tab);
  }, [tab]);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-14">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs tracking-[0.25em] text-amber-200/80">
            BIJAL SANG KATHAK • GALLERY
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">Gallery</h1>
          <p className="mt-3 max-w-2xl text-neutral-300">
            A glimpse of performances, training moments, and highlights.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cx(
                "rounded-full px-4 py-2 text-sm border transition",
                tab === t
                  ? "border-amber-300/60 bg-amber-300/10 text-amber-200"
                  : "border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center text-neutral-400">
            More photos coming soon.
          </p>
        ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <button
              key={item.src}
              onClick={() => setOpen(item)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

            </button>
          ))}
        </div>
        )}
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={open.src}
                alt={open.alt}
                fill
                sizes="90vw"
                className="object-contain bg-black"
              />
            </div>

            <div className="flex items-center justify-end px-4 py-3 text-sm text-white/80">
              <button
                onClick={() => setOpen(null)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
