export default function Keyframes() {
  return (
    <style>{`
      @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
      @keyframes pop { 0%{transform:scale(.97)} 50%{transform:scale(1.03)} 100%{transform:scale(1)} }
      @keyframes slideUp { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }
      .anim-shake{animation:shake .4s} .anim-pop{animation:pop .3s} .anim-slide-up{animation:slideUp .25s ease-out}
      @media (prefers-reduced-motion: reduce){ .anim-shake,.anim-pop,.anim-slide-up{animation:none} }
    `}</style>
  );
}