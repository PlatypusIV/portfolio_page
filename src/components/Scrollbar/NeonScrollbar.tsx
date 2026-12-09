import React, { useEffect, useRef } from 'react';

import style from './NeonScrollbar.module.scss';

interface NeonScrollbarProps {
  // Returns the scrolling element; for the page that is document.scrollingElement.
  target: () => HTMLElement | null;
  arrows?: boolean;
  // Positions the bar and sets --acc.
  className?: string;
}

const STEP = 120;

// Custom scrollbar: the thumb follows the scroller; arrows step, the rail pages, the thumb drags.
// Pass a stable `target` (module-level or memoised), it is an effect dependency. The target is
// resolved once per mount, so remount the bar (e.g. with a key) when its scroller is replaced.
export default function NeonScrollbar({ target, arrows = false, className }: NeonScrollbarProps): JSX.Element {
  const sbRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const endDrag = useRef<(() => void) | null>(null);

  useEffect(() => {
    const sc = target(), sb = sbRef.current, rail = railRef.current, th = thumbRef.current;
    if (!sc || !sb || !rail || !th) return;
    const sync = (): void => {
      const over = sc.scrollHeight - sc.clientHeight;
      sb.hidden = over <= 1;
      if (sb.hidden) return;
      const rh = rail.clientHeight, h = Math.min(rh, Math.max(24, rh * sc.clientHeight / sc.scrollHeight));
      th.style.height = h + 'px';
      th.style.top = (rh - h) * sc.scrollTop / over + 'px';
    };
    // The page's scroll events fire on window, not on <html>.
    const scrollSource: HTMLElement | Window = sc === document.scrollingElement ? window : sc;
    scrollSource.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    const ro = new ResizeObserver(sync);
    ro.observe(sc === document.scrollingElement ? document.body : sc);
    Array.from(sc.children).forEach((child) => ro.observe(child));
    sync();
    return () => {
      scrollSource.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      ro.disconnect();
      endDrag.current?.();
    };
  }, [target]);

  const step = (dir: number): void => {
    target()?.scrollBy({ top: dir * STEP, behavior: 'smooth' });
  };

  const onRailClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    const sc = target(), th = thumbRef.current;
    if (!sc || !th || e.target !== e.currentTarget) return;
    const dir = e.nativeEvent.offsetY < th.offsetTop ? -1 : 1;
    sc.scrollBy({ top: dir * sc.clientHeight * .8, behavior: 'smooth' });
  };

  const onThumbDown = (e: React.PointerEvent<HTMLSpanElement>): void => {
    const sc = target(), sb = sbRef.current, rail = railRef.current, th = e.currentTarget;
    if (!sc || !sb || !rail || e.button !== 0 || endDrag.current || rail.clientHeight - th.offsetHeight <= 0) return;
    e.preventDefault();
    const y0 = e.clientY, s0 = sc.scrollTop;
    const ratio = (sc.scrollHeight - sc.clientHeight) / (rail.clientHeight - th.offsetHeight);
    th.setPointerCapture(e.pointerId);
    sb.classList.add(style.drag);
    // "instant" so a smooth scroll-behavior doesn't make the thumb lag behind the pointer.
    const move = (ev: PointerEvent): void => sc.scrollTo({ top: s0 + (ev.clientY - y0) * ratio, behavior: 'instant' });
    const up = (): void => {
      sb.classList.remove(style.drag);
      th.removeEventListener('pointermove', move);
      th.removeEventListener('pointerup', up);
      th.removeEventListener('pointercancel', up);
      endDrag.current = null;
    };
    th.addEventListener('pointermove', move);
    th.addEventListener('pointerup', up);
    th.addEventListener('pointercancel', up);
    endDrag.current = up;
  };

  return (
    <div ref={sbRef} className={`${style.sb} ${className ?? ''}`} aria-hidden="true" hidden>
      {arrows && <button className={style.arrow} type="button" tabIndex={-1} onClick={() => step(-1)} />}
      <div ref={railRef} className={style.rail} onClick={onRailClick}>
        <span ref={thumbRef} className={style.thumb} onPointerDown={onThumbDown} />
      </div>
      {arrows && <button className={`${style.arrow} ${style.down}`} type="button" tabIndex={-1} onClick={() => step(1)} />}
    </div>
  );
}

const pageTarget = (): HTMLElement | null => document.scrollingElement as HTMLElement | null;

// The whole-page bar, mounted once in App.
export function PageScrollbar(): JSX.Element {
  return <NeonScrollbar target={pageTarget} className={style.page} />;
}
