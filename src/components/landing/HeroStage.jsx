import React, { useEffect, useRef } from 'react';

const HERO_SRC = '/LearnSteerNewHero.jpg';

export default function HeroStage() {
  const imgRef = useRef(null);

  // Crop 4 avatar faces from the hero image into the social-proof pill.
  // SocialProof emits the <img class="js-proof-avatar"> placeholders;
  // this effect fills their `src` after the hero finishes loading.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const crop = () => {
      const avatars = Array.from(
        document.querySelectorAll('.js-proof-avatar')
      );
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;
      const s = Math.min(ih * 0.34, iw * 0.17);
      if (!s) return; // degenerate (0×0) image; drawImage would throw
      const xs = [0.19, 0.41, 0.6, 0.81];
      avatars.forEach((av, i) => {
        let sx = iw * xs[i] - s / 2;
        let sy = ih * 0.6 - s / 2;
        sx = Math.max(0, Math.min(sx, iw - s));
        sy = Math.max(0, Math.min(sy, ih - s));
        const c = document.createElement('canvas');
        c.width = 96;
        c.height = 96;
        try {
          c.getContext('2d').drawImage(img, sx, sy, s, s, 0, 0, 96, 96);
          av.src = c.toDataURL('image/png');
        } catch {
          /* ignore (e.g. tainted canvas) */
        }
      });
    };

    if (img.complete && img.naturalWidth) crop();
    img.addEventListener('load', crop);
    return () => img.removeEventListener('load', crop);
  }, []);

  return (
    <div className="absolute inset-x-0 bottom-0 h-2/3 max-md:h-[57%] z-5">
      <img
        ref={imgRef}
        src={HERO_SRC}
        alt="A diverse group of cheering graduate students"
        className="w-full h-full object-cover object-top block"
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

