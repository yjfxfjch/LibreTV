/** 点播与直播共用的起播占位，字号跟随播放器宽度。 */
export function PlayerPoster() {
  return (
    <div aria-hidden className="absolute inset-0 grid place-content-center bg-black text-center pointer-events-none [container-type:inline-size]">
      <div className="brand-gradient font-bold text-[10cqw] leading-tight">JCHTV</div>
      <div className="mt-[1cqw] text-[3cqw] text-neutral-400">自由观影，畅享精彩</div>
    </div>
  );
}
