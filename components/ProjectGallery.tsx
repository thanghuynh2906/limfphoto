"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { getMediaUrl, type GalleryImage } from "@/lib/media";
import { pickLang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export default function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i! + 1) % images.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i! - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length]);

  return (
    <>
      <div className="columns-1 gap-6 space-y-6 sm:columns-2">
        {images.map((img, idx) => {
          const src = getMediaUrl(img, 1400, 88);
          const cap = pickLang(lang, img.caption, img.captionEn);
          return (
            <figure
              key={img._key || idx}
              onClick={() => setIndex(idx)}
              className="break-inside-avoid cursor-zoom-in overflow-hidden bg-sand"
            >
              {src && (
                <Image
                  src={src}
                  alt={cap || `${title} - ${idx + 1}`}
                  width={1400}
                  height={1750}
                  className="h-auto w-full object-cover transition duration-500 hover:opacity-95"
                />
              )}
              {cap && <figcaption className="px-2 py-2 text-xs text-taupe">{cap}</figcaption>}
            </figure>
          );
        })}
      </div>

      {index !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/95 p-4"
          onClick={() => setIndex(null)}
        >
          <button
            type="button"
            onClick={() => setIndex(null)}
            className="absolute right-6 top-6 text-paper/80 hover:text-paper"
            aria-label="Đóng"
          >
            <X size={28} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index - 1 + images.length) % images.length);
            }}
            className="absolute left-4 text-paper/80 hover:text-paper md:left-8"
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={34} />
          </button>

          <div className="relative max-h-[88vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getMediaUrl(images[index], 2000, 92)}
              alt={pickLang(lang, images[index].caption, images[index].captionEn) || title}
              className="max-h-[85vh] w-auto object-contain"
            />
            <p className="mt-3 text-center text-xs text-paper/70">
              {index + 1} / {images.length}
              {pickLang(lang, images[index].caption, images[index].captionEn)
                ? ` — ${pickLang(lang, images[index].caption, images[index].captionEn)}`
                : ""}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index + 1) % images.length);
            }}
            className="absolute right-4 text-paper/80 hover:text-paper md:right-8"
            aria-label="Ảnh sau"
          >
            <ChevronRight size={34} />
          </button>
        </div>
      )}
    </>
  );
}