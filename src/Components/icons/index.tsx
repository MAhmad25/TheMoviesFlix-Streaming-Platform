import { useId, type ReactNode } from "react";
import { GlassFeaturedIcon } from "./glass/featured";
import { GlassPlayIcon, type GlassPlayIconProps as IconProps } from "./glass/play";

export { GlassHomeIcon as HomeIcon } from "./glass/home";
export { GlassBackIcon as BackIcon } from "./glass/back";
export { GlassNextIcon as NextIcon } from "./glass/next";
export { GlassUpIcon as UpIcon } from "./glass/up";
export { GlassRemoveIcon as CloseIcon } from "./glass/remove";
export { GlassAddIcon as AddIcon } from "./glass/add";
export { GlassVerifiedIcon as VerifiedIcon } from "./glass/verified";
export { GlassDownloadIcon as DownloadIcon } from "./glass/download";
export { GlassCloudIcon as CloudIcon } from "./glass/cloud";
export { GlassCameraIcon as CameraIcon } from "./glass/camera";
export { GlassInstantIcon as InstantIcon } from "./glass/instant";
export { GlassPlayIcon as PlayIcon };

// Share the filters and masks across every rating in the infinite movie grid.
export function StarDefinition() {
      return (
            <svg aria-hidden="true" className="absolute size-0">
                  <defs><GlassFeaturedIcon id="rating-star" color="#ffa900" className="saturate-200" /></defs>
            </svg>
      );
}

export function StarIcon({ size = 24, className = "" }: Pick<IconProps, "size" | "className">) {
      return (
            <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}
                  className={`motion-safe:transition-transform motion-safe:hover:scale-110 motion-safe:hover:-rotate-6 ${className}`}>
                  <use href="#rating-star" />
            </svg>
      );
}

export function CirclePlayIcon(props: IconProps) {
      return <GlassPlayIcon className="rounded-full border-[1.5px] border-current" {...props} />;
}

export function MovieIcon({ className = "", ...props }: IconProps) {
      return <GlassPlayIcon className={`rounded-[25%] border-2 border-current ${className}`} {...props} />;
}

// Original MoviesFlix drawings for symbols outside the free beUI set.
function GlassGlyph({ size = 24, title, children, ...props }: IconProps & { children: ReactNode }) {
      const id = useId();
      return (
            <svg viewBox="0 0 24 24" width={size} height={size} role={title ? "img" : undefined}
                  aria-hidden={title ? undefined : true} stroke="currentColor" strokeWidth={1.8}
                  strokeLinecap="round" strokeLinejoin="round" fill={`url(#${id})`} {...props}>
                  {title && <title>{title}</title>}
                  <defs>
                        <linearGradient id={id} x1="0" y1="0" x2="0.45" y2="1">
                              <stop stopColor="#ffb196" stopOpacity=".82" />
                              <stop offset=".45" stopColor="#ff7949" stopOpacity=".38" />
                              <stop offset=".46" stopColor="currentColor" stopOpacity=".22" />
                              <stop offset="1" stopColor="currentColor" stopOpacity=".58" />
                        </linearGradient>
                  </defs>
                  {children}
            </svg>
      );
}

export function TvIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <rect x="2" y="6.5" width="20" height="14" rx="4" />
                  <path fill="none" d="m8 2.5 4 4 4-4M18 12v3" />
            </GlassGlyph>
      );
}

export function PeopleIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <circle cx="9" cy="7" r="4" />
                  <path d="M2 19c0-3.3 3-5.5 7-5.5s7 2.2 7 5.5q0 2-2 2H4q-2 0-2-2Z" />
                  <path fill="none" d="M16 4a3.5 3.5 0 0 1 0 7m2 3c2.5.7 4 2.5 4 5q0 2-2 2" />
            </GlassGlyph>
      );
}

export function SearchIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="m15.5 15.5 5.5 5.5" strokeWidth="3" />
            </GlassGlyph>
      );
}

export function TrailerIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <path d="M2 10h20v7a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Zm0 0-.5-2.4a2.5 2.5 0 0 1 2-3l14-2.6a2.5 2.5 0 0 1 3 2l.4 2Z" />
                  <path fill="none" d="m6 4.2 3 4.2m4-5.5 3 4.2" />
            </GlassGlyph>
      );
}

export function ClockIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <circle cx="12" cy="12" r="9.5" />
                  <path fill="none" d="M12 6.5V12l4 2.5" />
            </GlassGlyph>
      );
}

export function CalendarIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <rect x="2.5" y="4.5" width="19" height="17" rx="4" />
                  <path d="M7 2v5m10-5v5M3 10h18M7 15h4" />
            </GlassGlyph>
      );
}

export function ReloadIcon(props: IconProps) {
      return (
            <GlassGlyph {...props}>
                  <path d="M21 9a9.2 9.2 0 1 0-.5 7" fill="none" strokeWidth="2.5" />
                  <path d="M21.5 3.5v6h-6Z" />
            </GlassGlyph>
      );
}
