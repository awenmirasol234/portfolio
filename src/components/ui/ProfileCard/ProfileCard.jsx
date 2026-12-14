/**
 * Holographic 3D profile portrait card with pointer-reactive tilt physics,
 * ambient glare reflection, and noise grain shader overlays.
 */

import { memo, useEffect, useRef } from 'react';
import {
  clamp,
  getTiltAngle,
  getParallaxShift,
  resolvePalette,
  resolveFoil,
  buildBackdrop,
  resolvePatternSource,
  stepAxis,
  isStillMoving,
} from './profile-card-math';

import './ProfileCard.css';

function DefaultContactIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinejoin="round" strokeWidth="1.8" d="M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6" />
      <path strokeLinejoin="round" strokeWidth="1.8" d="M2.01577 13.4756C2.08114 16.5412 2.11383 18.0739 3.24496 19.2094C4.37608 20.3448 5.95033 20.3843 9.09883 20.4634C11.0393 20.5122 12.9607 20.5122 14.9012 20.4634C18.0497 20.3843 19.6239 20.3448 20.7551 19.2094C21.8862 18.0739 21.9189 16.5412 21.9842 13.4756C22.0053 12.4899 22.0053 11.5101 21.9842 10.5244C21.9189 7.45886 21.8862 5.92609 20.7551 4.79066C19.6239 3.65523 18.0497 3.61568 14.9012 3.53657C12.9607 3.48781 11.0393 3.48781 9.09882 3.53656C5.95033 3.61566 4.37608 3.65521 3.24495 4.79065C2.11382 5.92608 2.08114 7.45885 2.01576 10.5244C1.99474 11.5101 1.99475 12.4899 2.01577 13.4756Z" />
    </svg>
  );
}

const THEMES = {
  dark: {
    '--pc-frame': 'rgba(20, 20, 22, 0.75)',
    '--pc-frame-solid': 'rgba(20, 20, 22, 0.94)',
    '--pc-frame-edge': 'rgba(255, 255, 255, 0.08)',
    '--pc-frame-highlight': 'rgba(255, 255, 255, 0.07)',
    '--pc-frame-shadow': '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
    '--pc-tile': 'linear-gradient(180deg, #1a1a1d 0%, #141416 100%)',
    '--pc-tile-edge': 'rgba(255, 255, 255, 0.07)',
    '--pc-tile-highlight': 'rgba(255, 255, 255, 0.12)',
    '--pc-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.7)',
    '--pc-ink': '#f4f4f5',
    '--pc-muted': 'rgba(244, 244, 245, 0.6)',
    '--pc-shade': 'rgba(0, 0, 0, 0.5)'
  },
  light: {
    '--pc-frame': 'rgba(248, 248, 247, 0.85)',
    '--pc-frame-solid': 'rgba(248, 248, 247, 0.96)',
    '--pc-frame-edge': 'rgba(24, 24, 27, 0.07)',
    '--pc-frame-highlight': 'rgba(255, 255, 255, 0.95)',
    '--pc-frame-shadow': '0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)',
    '--pc-tile': 'linear-gradient(180deg, #ffffff 0%, #f9f9f8 100%)',
    '--pc-tile-edge': 'rgba(24, 24, 27, 0.08)',
    '--pc-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--pc-tile-shadow': '0 4px 10px -5px rgba(24, 24, 27, 0.25)',
    '--pc-ink': '#27272a',
    '--pc-muted': 'rgba(39, 39, 42, 0.6)',
    '--pc-shade': 'rgba(24, 24, 27, 0.12)'
  }
};

const FOILS = {
  dark: {
    '--pc-blend': 'color-dodge',
    '--pc-holo-filter': 'hue-rotate(0deg)',
    '--pc-sheen': 'rgba(255, 255, 255, 0.16)'
  },
  light: {
    '--pc-blend': 'multiply',
    '--pc-holo-filter': 'invert(1) hue-rotate(180deg)',
    '--pc-sheen': 'rgba(255, 255, 255, 0)'
  }
};

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>"
)}")`;

// Tileable developer icon pattern SVG for holographic backdrop
const DEFAULT_ICON_PATTERN = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72' fill='none'><g stroke='#ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 20l-5 5 5 5M22 20l5 5-5 5M20 17l-4 16'/><path d='M52 14v14M45 21h14M47 16l10 10M57 16l-10 10'/><path d='M10 52l5 5-5 5M19 62h7'/><path d='M52 48l8 10-8 10-8-10z'/></g></svg>"
)}`;

const ProfileCard = ({
  avatarUrl = '',
  iconUrl,
  iconPattern = false,
  miniAvatarUrl,
  name = 'Javi A. Torres',
  title = 'Software Engineer',
  handle = 'javicodes',
  status = 'Online',
  statusColor = '#22c55e',
  contactText = 'Contact',
  contactIcon: ContactIcon = DefaultContactIcon,
  showUserInfo = true,
  onContactClick,
  theme = 'dark',
  backdropColor,
  radius = 16,
  holo = 0.8,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 8,
  intro = true,
  className = ''
}) => {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const photoRef = useRef(null);
  const sheenRef = useRef(null);
  const holoRef = useRef(null);
  const holoGlowRef = useRef(null);
  const holoShiftRef = useRef(null);
  const glareRef = useRef(null);
  const shadeRef = useRef(null);
  const engineRef = useRef(null);
  const settings = { enableTilt, tiltStrength, parallax, intro, glare };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const size = { width: root.offsetWidth, height: root.offsetHeight };
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    let raf = 0;
    let last = 0;
    let slowUntil = 0;
    let touchId = null;
    let introDone = !settingsRef.current.intro || reduced;

    const write = () => {
      const { enableTilt: tiltOn, tiltStrength: strength, parallax: depth, glare: glareAmt } = settingsRef.current;
      const angle = getTiltAngle(tiltOn, reduced, strength);
      const tilt = Math.min(1, Math.hypot(x.p, y.p));
      const lightX = `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`;
      const lightY = `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`;
      const pointerX = `${((x.p + 1) * 50).toFixed(2)}%`;
      const pointerY = `${((y.p + 1) * 50).toFixed(2)}%`;
      const bandX = `${(50 + x.p * 15).toFixed(2)}%`;
      const bandY = `${(50 + y.p * 15).toFixed(2)}%`;
      const shiftX = getParallaxShift(x.p, reduced, depth).toFixed(2);
      const shiftY = getParallaxShift(y.p, reduced, depth).toFixed(2);
      const active = light.p;
      const hidden = active <= 0.002;
      const shadeHidden = tilt * active <= 0.002;

      if (bodyRef.current) {
        const rx = (y.p * angle).toFixed(3);
        const ry = (-x.p * angle).toFixed(3);

        let bodyTransform = '';
        if (angle !== 0 && !(Math.abs(y.p) < 0.0002 && Math.abs(x.p) < 0.0002)) {
          bodyTransform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
        bodyRef.current.style.transform = bodyTransform;
      }

      if (photoRef.current) {
        let photoTransform = '';
        if (!reduced && depth !== 0 && !(Math.abs(x.p) < 0.0002 && Math.abs(y.p) < 0.0002)) {
          photoTransform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
        }
        photoRef.current.style.transform = photoTransform;
      }

      if (holoRef.current) {
        const hs = holoRef.current.style;
        hs.setProperty('--pc-pointer-x', pointerX);
        hs.setProperty('--pc-pointer-y', pointerY);
        hs.setProperty('--pc-band-x', bandX);
        hs.setProperty('--pc-band-y', bandY);
        hs.setProperty('--pc-shift-x', `${shiftX}px`);
        hs.setProperty('--pc-shift-y', `${shiftY}px`);
        hs.setProperty('--pc-reach', tilt.toFixed(4));
        hs.setProperty('--pc-active', active.toFixed(4));
      }

      let hiddenVisibility = '';
      if (hidden) {
        hiddenVisibility = 'hidden';
      }

      if (holoGlowRef.current) {
        holoGlowRef.current.style.visibility = hiddenVisibility;
      }
      if (holoShiftRef.current) {
        holoShiftRef.current.style.visibility = hiddenVisibility;
      }

      if (sheenRef.current) {
        const ss = sheenRef.current.style;
        ss.visibility = hiddenVisibility;
        if (!hidden) {
          ss.setProperty('--pc-light-x', lightX);
          ss.setProperty('--pc-light-y', lightY);
          ss.setProperty('--pc-active', active.toFixed(4));
        }
      }

      if (glareRef.current) {
        const gs = glareRef.current.style;
        gs.visibility = hiddenVisibility;
        if (!hidden) {
          gs.setProperty('--pc-light-x', lightX);
          gs.setProperty('--pc-light-y', lightY);
          gs.setProperty('--pc-active', active.toFixed(4));
        }
      }

      if (shadeRef.current) {
        const sh = shadeRef.current.style;

        let shadeVisibility = '';
        let shadeOpacity = (clamp(glareAmt, 0, 1) * tilt * active).toFixed(4);
        if (shadeHidden) {
          shadeVisibility = 'hidden';
          shadeOpacity = '0';
        }
        sh.visibility = shadeVisibility;
        sh.opacity = shadeOpacity;
        if (!shadeHidden) {
          sh.setProperty('--pc-light-x', lightX);
          sh.setProperty('--pc-light-y', lightY);
        }
      }
    };

    const frame = now => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      stepAxis(x, dt, slow);
      stepAxis(y, dt, slow);

      let tau = 0.45;
      if (light.target > light.p) {
        tau = 0.18;
      } else if (slow) {
        tau = 0.9;
      }
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      const moving = isStillMoving(x, y, light);
      if (moving) {
        raf = requestAnimationFrame(frame);
      } else {
        x.p = x.target;
        y.p = y.target;
        light.p = light.target;
        write();
        root.removeAttribute('data-animating');
        raf = 0;
      }
    };

    const wake = () => {
      if (raf) return;
      root.setAttribute('data-animating', '');
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx, ny, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      if (on) {
        light.target = 1;
      } else {
        light.target = 0;
      }
      slowUntil = 0;
      wake();
    };

    let cachedRect = null;

    const measureRect = () => {
      cachedRect = root.getBoundingClientRect();
    };

    const aimAt = event => {
      if (!cachedRect) measureRect();
      const rect = cachedRect;
      if (!rect || !rect.width || !rect.height) return;
      aim(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const release = () => {
      cachedRect = null;
      aim(0, 0, false);
    };

    const onEnter = event => {
      measureRect();
      if (event.pointerType === 'mouse') aimAt(event);
    };
    const onMove = event => {
      if (event.pointerType === 'mouse' || event.pointerId === touchId) aimAt(event);
    };
    const onLeave = event => {
      if (event.pointerType === 'mouse') release();
    };
    const onDown = event => {
      measureRect();
      if (event.pointerType === 'mouse') return;
      touchId = event.pointerId;
      aimAt(event);
    };
    const onUp = event => {
      if (event.pointerId !== touchId) return;
      touchId = null;
      release();
    };

    root.addEventListener('pointerenter', onEnter, { passive: true });
    root.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave, { passive: true });
    root.addEventListener('pointerdown', onDown, { passive: true });
    root.addEventListener('pointerup', onUp, { passive: true });
    root.addEventListener('pointercancel', onUp, { passive: true });

    const observer = new ResizeObserver(() => {
      size.width = root.offsetWidth;
      size.height = root.offsetHeight;
      measureRect();
      write();
    });
    observer.observe(root);

    engineRef.current = write;
    write();

    let intersectionObserver = null;
    const startIntro = () => {
      if (introDone) return;
      introDone = true;
      x.p = 0.62;
      y.p = -0.55;
      light.p = 1;
      slowUntil = performance.now() + 1400;
      write();
      wake();
    };

    if (!introDone && typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        entries => {
          if (entries.some(entry => entry.isIntersecting)) {
            startIntro();
            intersectionObserver?.disconnect();
            intersectionObserver = null;
          }
        },
        { rootMargin: '0px' }
      );
      intersectionObserver.observe(root);
    } else if (!introDone) {
      startIntro();
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersectionObserver?.disconnect();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.();
  }, [enableTilt, tiltStrength, parallax, glare]);

  const palette = resolvePalette(theme);
  const foil = resolveFoil(backdropColor, palette);
  const backdrop = buildBackdrop(backdropColor);
  const patternSource = resolvePatternSource(iconUrl, iconPattern, DEFAULT_ICON_PATTERN);

  let patternValue = 'linear-gradient(#000, #000)';
  let patternSize = '100% 100%';
  let holoGain = 0.75;
  let holoDetail = 0;
  if (patternSource) {
    patternValue = `url("${patternSource}")`;
    patternSize = '180% auto';
    holoGain = 1.25;
    if (foil === 'dark') {
      holoDetail = 1;
    }
  }

  let photoContent = null;
  if (avatarUrl) {
    photoContent = (
      <img ref={photoRef} className="profile-card__photo" src={avatarUrl} alt={name || ''} loading="eager" decoding="async" draggable={false} />
    );
  }

  let infoContent = null;
  if (name || title) {
    let nameContent = null;
    if (name) {
      nameContent = <h3 className="profile-card__name">{name}</h3>;
    }

    let titleContent = null;
    if (title) {
      titleContent = <p className="profile-card__title">{title}</p>;
    }

    infoContent = (
      <>
        <span className="profile-card__scrim" />
        <div className="profile-card__info">
          {nameContent}
          {titleContent}
        </div>
      </>
    );
  }

  let footerContent = null;
  if (showUserInfo) {
    let miniAvatarContent = null;
    if (miniAvatarUrl) {
      miniAvatarContent = (
        <span className="profile-card__avatar">
          <img src={miniAvatarUrl} alt="" loading="eager" decoding="async" draggable={false} />
        </span>
      );
    }

    let handleContent = null;
    if (handle) {
      handleContent = <span className="profile-card__handle">@{handle}</span>;
    }

    let statusContent = null;
    if (status) {
      statusContent = <span className="profile-card__status">{status}</span>;
    }

    let contactContent = null;
    if (contactText) {
      let contactAriaLabel = contactText;
      if (name) {
        contactAriaLabel = `${contactText} ${name}`;
      }

      contactContent = (
        <button
          type="button"
          className="profile-card__contact"
          onClick={onContactClick}
          aria-label={contactAriaLabel}
        >
          <ContactIcon className="w-4 h-4" />
          {contactText}
        </button>
      );
    }

    footerContent = (
      <div className="profile-card__footer">
        {miniAvatarContent}
        <div className="profile-card__meta">
          {handleContent}
          {statusContent}
        </div>
        {contactContent}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`profile-card ${className}`.trim()}
      style={{
        ...THEMES[palette],
        ...FOILS[foil],
        '--pc-radius': `${Math.max(0, radius)}px`,
        '--pc-backdrop': backdrop,
        '--pc-holo': clamp(holo, 0, 1),
        '--pc-glare': clamp(glare, 0, 1),
        '--pc-parallax': `${Math.max(0, parallax)}px`,
        '--pc-status': statusColor,
        '--pc-grain': GRAIN,
        '--pc-pattern': patternValue,
        '--pc-pattern-size': patternSize,
        '--pc-holo-gain': holoGain,
        '--pc-holo-detail': holoDetail
      }}
    >
      <div ref={bodyRef} className="profile-card__body">
        <div className="profile-card__tile">
          <span ref={sheenRef} className="profile-card__sheen" />
          <span ref={holoRef} className="profile-card__holo">
            <span ref={holoGlowRef} className="profile-card__holo-glow" />
            <span ref={holoShiftRef} className="profile-card__holo-shift" />
          </span>
          {photoContent}
          {infoContent}
          <span className="profile-card__tile-rim" />
        </div>

        {footerContent}

        <span ref={glareRef} className="profile-card__glare" />
        <span ref={shadeRef} className="profile-card__shade" />
        <span className="profile-card__rim" />
      </div>
    </div>
  );
};

export default memo(ProfileCard);
