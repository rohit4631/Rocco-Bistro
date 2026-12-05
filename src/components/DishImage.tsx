"use client";

import { useEffect, useState } from "react";

interface DishImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
}

const FALLBACK_SRC = "/images/placeholder-dish.svg";

export function DishImage({
  src,
  alt,
  className = "",
  priority = false,
}: DishImageProps) {
  const [imgSrc, setImgSrc] = useState(src && src.trim() ? src : FALLBACK_SRC);

  useEffect(() => {
    setImgSrc(src && src.trim() ? src : FALLBACK_SRC);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => {
        if (imgSrc !== FALLBACK_SRC) {
          setImgSrc(FALLBACK_SRC);
        }
      }}
      className={className}
    />
  );
}
