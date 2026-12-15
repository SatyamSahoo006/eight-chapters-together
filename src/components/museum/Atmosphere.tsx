import type { CSSProperties } from "react";

import { useParallax } from "@/hooks/use-parallax";
import { getAtmosphere } from "@/lib/atmosphere";

export interface AtmosphereProps {
  /** Index of the chapter whose room should be shown. */
  chapterIndex: number;
}

/**
 * The layered cinematic backdrop behind every chapter.
 *
 * Painted as six stacked layers — fallback gradient, plate, scrim, light,
 * drifting dust, vignette and grain — and rendered with `aria-hidden` so it
 * is invisible to assistive technology. All layers are CSS backgrounds, so
 * no <img> elements ever reach the DOM.
 *
 * It sits at z-0 with pointer-events disabled: every chapter's content
 * (z-10 and above) stays fully interactive.
 */
export function Atmosphere({ chapterIndex }: AtmosphereProps) {
  const config = getAtmosphere(chapterIndex);
  const plateRef = useParallax(config.depth);

  return (
    <div aria-hidden="true" className="atmosphere">
      {/* Guarantees an atmospheric frame even before a plate finishes loading. */}
      <div className="atmosphere__fallback" />

      {config.plate && (
        <div
          ref={plateRef}
          className="atmosphere__plate"
          style={
            {
              backgroundImage: `url("${config.plate}")`,
              "--focal": config.focal,
              "--plate-opacity": String(config.opacity ?? 0.9),
            } as CSSProperties
          }
        />
      )}

      <div className="atmosphere__scrim" style={{ "--scrim": config.scrim } as CSSProperties} />
      <div className="atmosphere__light" style={{ "--light": config.light } as CSSProperties} />

      {config.overlay && (
        <div
          className="atmosphere__overlay"
          style={
            {
              backgroundImage: `url("${config.overlay.src}")`,
              "--overlay-opacity": String(config.overlay.opacity),
              "--overlay-blend": config.overlay.blend,
            } as CSSProperties
          }
        />
      )}

      <div className="atmosphere__dust" />
      <div className="atmosphere__vignette" />
      <div className="atmosphere__grain" />
    </div>
  );
}
