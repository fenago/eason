import { useEffect, useRef, useState } from 'react';
import type { ImageAsset, VideoAsset } from '../content/media';

/**
 * Responsive image: WebP source + JPEG fallback, srcset/sizes, intrinsic width/height (no layout shift).
 * Lazy by default; `priority` makes it eager with fetchpriority="high" (only the Home poster).
 * No `style` prop (CSP) — size and crop it with classes (object-fit lives in CSS).
 */
export function Picture({
  image,
  sizes,
  className,
  imgClassName,
  priority = false,
  eager = false,
}: {
  image: ImageAsset;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Load immediately without raising fetch priority (small above-the-fold marks). */
  eager?: boolean;
}) {
  const srcSet = (ext: 'webp' | 'jpg') => image.widths.map((w) => `${image.base}-${w}.${ext} ${w}w`).join(', ');
  // Fallback src: the largest rendition <= 1280px.
  const fallback = [...image.widths].reverse().find((w) => w <= 1280) ?? image.widths[0];
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        className={imgClassName}
        src={`${image.base}-${fallback}.jpg`}
        srcSet={srcSet('jpg')}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority || eager ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}

function prefersReducedMotion(): boolean {
  // No matchMedia (old browsers, jsdom): treat as reduced so nothing moves unexpectedly.
  return typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * At most one loop moves at a time: when one starts playing, the previous one pauses (it resumes when it is
 * scrolled back into view). Module state is client-only — nothing here runs during prerender.
 */
let activeLoop: HTMLVideoElement | null = null;

/**
 * A contained, muted background loop (Home hero, Vision, About, Approach, Companies). Prerendered WITHOUT
 * autoplay: the poster <Picture> is what loads first and what reduced-motion users keep seeing. After
 * hydration, if motion is allowed, the loop plays only while at least half of it is on screen, and pauses
 * when scrolled away. A 44px pause/play toggle (WCAG 2.2.2) sits on the frame. The <video> is aria-hidden;
 * the poster's alt describes the scene.
 */
export function MediaVideo({
  video,
  label,
  caption,
  className,
  posterSizes = '(min-width: 1180px) 1132px, calc(100vw - 48px)',
  priority = false,
}: {
  video: VideoAsset;
  /** Accessible name of the pause/play toggle (aria-pressed carries the state). */
  label: string;
  /** Optional short dark-glass caption chip. */
  caption?: string;
  className?: string;
  posterSizes?: string;
  /** Eager, high-priority poster (only for an above-the-fold hero). */
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  // Once the first frame has played, keep the video layer visible (also when paused) so it never jumps back to the poster.
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReducedMotion()) return;
    v.muted = true; // React sets `muted` as a property, not an attribute; make sure before play().
    const play = () => {
      if (userPaused.current) return;
      v.play()?.catch(() => {
        /* Autoplay refused (data saver, codec, policy): the poster stays, the button still works. */
      });
    };
    if (typeof IntersectionObserver !== 'function') {
      play();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.intersectionRatio >= 0.5) play();
        else if (!v.paused) v.pause();
      },
      { threshold: [0, 0.5] },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      if (activeLoop === v) activeLoop = null;
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.muted = true;
      v.play()?.catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const onPlaying = () => {
    const v = ref.current;
    if (v && activeLoop && activeLoop !== v && !activeLoop.paused) activeLoop.pause();
    activeLoop = v;
    setPlaying(true);
    setStarted(true);
  };

  return (
    <figure className={`media-video ${started ? 'has-started' : ''} ${className ?? ''}`.trim()}>
      <Picture image={video.poster} sizes={posterSizes} className="media-video__poster" priority={priority} />
      <video
        ref={ref}
        className="media-video__el"
        src={video.src}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={onPlaying}
        onPause={() => setPlaying(false)}
      />
      {caption ? (
        <>
          <span className="media-video__scrim" aria-hidden="true" />
          <figcaption className="media-chip glass--dark media-video__caption">{caption}</figcaption>
        </>
      ) : null}
      <button type="button" className="media-video__toggle glass--dark" aria-label={label} aria-pressed={!playing} onClick={toggle}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /> : <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />}
        </svg>
      </button>
    </figure>
  );
}

/** Home: the framed loop under the hero CTAs (eager poster). */
export function HeroVideo({ video, caption, label, className }: { video: VideoAsset; caption: string; label: string; className?: string }) {
  return <MediaVideo video={video} caption={caption} label={label} className={`media-video--hero ${className ?? ''}`.trim()} priority />;
}

/**
 * Click-to-play facade: only the poster and a labelled button are in the page; the <video> (and its bytes)
 * load after the visitor asks for it, then it plays with native controls.
 */
export function VideoFacade({ video, label, duration, className }: { video: VideoAsset; label: string; duration: string; className?: string }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (active) ref.current?.focus();
  }, [active]);

  return (
    <div className={`media-facade ${className ?? ''}`.trim()}>
      {active ? (
        // TODO(verify): add <track kind="captions"> once a WebVTT file exists (WCAG 1.2.2) — see src/content/media.ts.
        // eslint-disable-next-line jsx-a11y/media-has-caption -- no captions exist yet; tracked as a launch blocker in media.ts
        <video
          ref={ref}
          className="media-facade__video"
          src={video.src}
          poster={`${video.poster.base}-${video.poster.widths[video.poster.widths.length - 1]}.jpg`}
          width={video.width}
          height={video.height}
          controls
          autoPlay
          playsInline
          preload="none"
          aria-label={video.alt}
        />
      ) : (
        <button type="button" className="media-facade__button" onClick={() => setActive(true)}>
          <Picture image={video.poster} sizes="(min-width: 960px) 520px, calc(100vw - 48px)" className="media-facade__poster" />
          <span className="media-facade__scrim" aria-hidden="true" />
          <span className="media-facade__label glass--dark">
            <span className="media-facade__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span>
              {label} <span className="media-facade__duration">({duration})</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
