import Image from "next/image";

import { siteConfig } from "@/site.config";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/layout/section-header";

/* 요리 사진(갤러리) 섹션.
   - 제목/설명/사진 목록: site.config.ts 의 gallery
   - 사진 파일: public/images/gallery 폴더 */
export function Gallery() {
  const { gallery } = siteConfig;

  return (
    <section id="gallery" className="scroll-mt-16 py-24">
      <Container>
        <SectionHeader
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          description={gallery.description}
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.photos.map((photo, i) => (
            <figure
              key={photo.src}
              className={
                "group relative aspect-square overflow-hidden rounded-xl bg-muted" +
                (i === 0 ? " col-span-2 lg:row-span-2" : "")
              }
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
