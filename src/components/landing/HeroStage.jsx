import React from 'react';
// Imported (not served from /public) so Vite adds a content hash to the file name.
// Replacing the picture later changes the URL, so cached copies can never go stale.
import HERO_SRC from '../../assets/images/landing-hero.jpg';

const STAGE_CLASSES =
  'absolute inset-x-0 bottom-0 h-2/3 max-md:h-[57%] z-5 [@media(min-width:421px)_and_(max-height:830px)]:translate-y-[44px] [@media(max-width:420px)_and_(max-height:700px)]:translate-y-[48px] min-[1921px]:max-w-[1920px] min-[1921px]:mx-auto min-[1921px]:[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] min-[1921px]:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]';

export default function HeroStage() {
  return (
    <div className={STAGE_CLASSES}>
      <img
        src={HERO_SRC}
        alt="A diverse group of cheering graduate students"
        className="w-full h-full object-cover object-top block"
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}
