import Image from "next/image";
import type { CaseStudyImage } from "@/data/case-studies/types";

type CaseStudyFigureProps = {
  image: CaseStudyImage;
  sizes: string;
};

export function CaseStudyFigure({ image, sizes }: CaseStudyFigureProps) {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-outline bg-surface">
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${image.alt}. Open full-size image in a new tab`}
        className="block focus-visible:-outline-offset-4"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="flex-1 border-t border-outline px-4 py-2 font-mono text-xs leading-4 text-muted">
        {image.caption}
      </figcaption>
    </figure>
  );
}
