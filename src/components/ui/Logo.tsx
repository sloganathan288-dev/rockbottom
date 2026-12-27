"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/data/site";

type LogoProps = {
  /** Size class for the wordmark text, e.g. "text-lg". */
  textClass?: string;
  /** Size class for the logo mark, e.g. "h-9 w-9". */
  markClass?: string;
  /** Force light styling for dark backgrounds. */
  light?: boolean;
};

/**
 * Brand logo.
 *
 * Uses the official logo file at public/images/logo/logo.png.
 * TODO(pending): drop the real logo file at that path — until it exists,
 * a styled wordmark fallback is shown automatically.
 */
export default function Logo({
  textClass = "text-lg",
  markClass = "h-9 w-9",
  light = false,
}: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !imgFailed;

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className="group flex items-center gap-2.5"
    >
      {showImage ? (
        <Image
          src="/images/logo/logo.png"
          alt={`${SITE.name} logo`}
          width={144}
          height={144}
          priority
          sizes="40px"
          className={`${markClass} rounded-xl object-cover`}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span
          className={`${markClass} flex items-center justify-center rounded-xl bg-brand font-display text-sm font-bold text-charcoal`}
          aria-hidden="true"
        >
          RB
        </span>
      )}
      <span
        className={`font-display font-bold tracking-tight ${textClass} ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        ROCK BOTTOM
      </span>
    </Link>
  );
}
