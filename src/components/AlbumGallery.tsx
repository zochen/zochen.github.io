"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryImage } from "@/data/gallery";

export default function AlbumGallery({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  // Step through the album in the lightbox, wrapping at either end.
  const step = useCallback(
    (delta: number) =>
      setSelected((current) =>
        current === null ? current : (current + delta + images.length) % images.length
      ),
    [images.length]
  );

  // Arrow keys move between images; Escape closes the lightbox.
  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, step]);

  const arrowClasses =
    "absolute top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white transition-colors p-2";

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((image, i) => (
          <motion.button
            key={i}
            onClick={() => setSelected(i)}
            className="relative aspect-square rounded-lg overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            {image.caption && (
              <div className="absolute inset-0 bg-warm-700/0 group-hover:bg-warm-700/50 transition-colors duration-200 flex items-end">
                <span className="text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {image.caption}
                </span>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-warm-700/90 dark:bg-black/90 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={28} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className={`${arrowClasses} left-2 md:left-6`}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={40} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className={`${arrowClasses} right-2 md:right-6`}
                  aria-label="Next image"
                >
                  <ChevronRight size={40} />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[selected].src}
                alt={images[selected].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              {images[selected].caption && (
                <p className="text-white/80 text-sm text-center mt-3">
                  {images[selected].caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
