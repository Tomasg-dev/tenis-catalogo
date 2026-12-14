"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import SneakerIcon from "./SneakerIcon";

interface TenisImageProps {
  imagenUrl: string | null;
  nombre: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

const DEFAULT_SIZES = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw";

export default function TenisImage({
  imagenUrl,
  nombre,
  priority = false,
  sizes = DEFAULT_SIZES,
  className = "aspect-square rounded-[24px]",
}: TenisImageProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const showImage = imagenUrl && !failed;

  // Si la imagen falla antes de que React hidrate, el onError no alcanza a
  // dispararse; esta verificación al montar evita que quede un ícono roto.
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [imagenUrl]);

  return (
    <div className={`relative w-full overflow-hidden bg-[var(--color-surface)]/60 ${className}`}>
      {showImage ? (
        <Image
          ref={imgRef}
          src={imagenUrl}
          alt={nombre}
          fill
          sizes={sizes}
          preload={priority}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[var(--color-ink)]/70">
          <SneakerIcon className="w-3/5" />
        </div>
      )}
    </div>
  );
}
