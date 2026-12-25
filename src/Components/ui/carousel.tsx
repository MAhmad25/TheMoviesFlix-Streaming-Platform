"use client";

import * as React from "react";
import EmblaCarousel, {
  type EmblaCarouselType,
  type EmblaOptionsType,
  type EmblaPluginType,
} from "embla-carousel";
import Autoplay, {
  type AutoplayOptionsType,
} from "embla-carousel-autoplay";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/utils";

type CarouselOrientation = "horizontal" | "vertical";

type CarouselApi = EmblaCarouselType;
type CarouselOptions = EmblaOptionsType;
type CarouselPlugin = EmblaPluginType;

type CarouselAutoplayOptions = AutoplayOptionsType & { resumeAfter?: number };

interface CarouselAutoplayState {
  delay: number;
  cycleId: number;
  isPlaying: boolean;
}

interface CarouselContextValue {
  api: CarouselApi | undefined;
  viewportRef: (node: HTMLDivElement | null) => void;
  orientation: CarouselOrientation;
  light: boolean;
  reducedMotion: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
  canScrollPrev: boolean;
  canScrollNext: boolean;
  autoplay: CarouselAutoplayState | null;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel(): CarouselContextValue {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) {
    throw new Error(
      "Carousel sub-components must be rendered inside <Carousel>",
    );
  }
  return ctx;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

interface CarouselProps extends Omit<
  React.ComponentPropsWithoutRef<"div">,
  "onSelect" | "onScroll" | "children"
> {
  orientation?: CarouselOrientation;
  loop?: boolean;
  align?: "start" | "center" | "end";
  slidesToScroll?: number | "auto";
  containScroll?: false | "trimSnaps" | "keepSnaps";
  active?: boolean;
  duration?: number;
  options?: CarouselOptions;
  autoplay?: boolean | CarouselAutoplayOptions;
  plugins?: CarouselPlugin[];
  light?: boolean;
  children: React.ReactNode;
}

function Carousel({
  orientation = "horizontal",
  loop = false,
  align = "start",
  slidesToScroll = 1,
  containScroll = "trimSnaps",
  active = true,
  duration,
  options,
  autoplay,
  plugins: userPlugins,
  light = false,
  className,
  children,
  ...rest
}: CarouselProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null);
  const [api, setApi] = React.useState<CarouselApi>();
  const viewportRef = React.useCallback((node: HTMLDivElement | null) => {
    setViewport(node);
  }, []);

  const autoplayEnabled = !!autoplay && !reducedMotion;
  const autoplayDelay =
    typeof autoplay === "object" && typeof autoplay.delay === "number"
      ? autoplay.delay
      : 4000;
  const resumeAfter =
    typeof autoplay === "object" && typeof autoplay.resumeAfter === "number"
      ? autoplay.resumeAfter
      : 0;

  React.useEffect(() => {
    if (!viewport) return;
    const plugins: CarouselPlugin[] = [];
    if (autoplayEnabled) {
      plugins.push(
        Autoplay({
          delay: autoplayDelay,
          playOnInit: true,
          stopOnInteraction: true,
          stopOnFocusIn: true,
          stopOnMouseEnter: false,
        }),
      );
    }
    if (userPlugins) plugins.push(...userPlugins);

    const embla = EmblaCarousel(
      viewport,
      {
        axis: orientation === "vertical" ? "y" : "x",
        loop,
        align,
        slidesToScroll,
        containScroll,
        active,
        ...(duration !== undefined
          ? { duration: reducedMotion ? 0 : duration }
          : {}),
        ...options,
      },
      plugins,
    );
    setApi(embla);
    return () => {
      embla.destroy();
      setApi(undefined);
    };
  }, [
    viewport,
    orientation,
    loop,
    align,
    slidesToScroll,
    containScroll,
    active,
    duration,
    options,
    userPlugins,
    autoplayEnabled,
    autoplayDelay,
    reducedMotion,
  ]);

  const [state, setState] = React.useState({
    selectedIndex: 0,
    scrollSnaps: [] as number[],
    canScrollPrev: false,
    canScrollNext: false,
  });

  React.useEffect(() => {
    if (!api) return;
    const sync = () => {
      setState({
        selectedIndex: api.selectedScrollSnap(),
        scrollSnaps: api.scrollSnapList(),
        canScrollPrev: api.canScrollPrev(),
        canScrollNext: api.canScrollNext(),
      });
    };
    sync();
    api.on("select", sync).on("reinit", sync);
    return () => {
      api.off("select", sync).off("reinit", sync);
    };
  }, [api]);

  const [autoplayState, setAutoplayState] =
    React.useState<CarouselAutoplayState | null>(null);

  React.useEffect(() => {
    if (!api) return;
    const plugin = api.plugins().autoplay;
    if (!plugin) {
      setAutoplayState(null);
      return;
    }

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    let inView = true;
    const clearResumeTimer = () => {
      if (resumeTimer !== undefined) {
        clearTimeout(resumeTimer);
        resumeTimer = undefined;
      }
    };
    const scheduleResume = () => {
      if (resumeAfter <= 0) return;
      clearResumeTimer();
      resumeTimer = setTimeout(() => {
        resumeTimer = undefined;
        if (inView) plugin.play();
      }, resumeAfter);
    };

    const setPlaying = (isPlaying: boolean) =>
      setAutoplayState((s) => (s ? { ...s, isPlaying } : s));
    const bumpCycle = () =>
      setAutoplayState((s) => ({
        delay: autoplayDelay,
        cycleId: (s?.cycleId ?? 0) + 1,
        isPlaying: plugin.isPlaying(),
      }));

    setAutoplayState({
      delay: autoplayDelay,
      cycleId: 0,
      isPlaying: plugin.isPlaying(),
    });

    const onPlay = () => {
      clearResumeTimer();
      setPlaying(true);
    };
    const onStop = () => setPlaying(false);
    const onTimerSet = () => bumpCycle();
    const onSelect = () => plugin.reset();
    const onPointerDown = () => {
      clearResumeTimer();
      plugin.stop();
    };
    const onPointerUp = () => scheduleResume();
    const onSlideFocus = () => {
      plugin.stop();
      scheduleResume();
    };

    api.on("autoplay:play", onPlay);
    api.on("autoplay:stop", onStop);
    api.on("autoplay:timerset", onTimerSet);
    api.on("autoplay:timerstopped", onStop);
    api.on("select", onSelect);
    api.on("pointerDown", onPointerDown);
    api.on("pointerUp", onPointerUp);
    api.on("slideFocusStart", onSlideFocus);

    const root = api.rootNode();
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        if (!plugin.isPlaying()) plugin.play();
      } else {
        clearResumeTimer();
        plugin.stop();
      }
    });
    visibility.observe(root);

    return () => {
      clearResumeTimer();
      visibility.disconnect();
      api.off("autoplay:play", onPlay);
      api.off("autoplay:stop", onStop);
      api.off("autoplay:timerset", onTimerSet);
      api.off("autoplay:timerstopped", onStop);
      api.off("select", onSelect);
      api.off("pointerDown", onPointerDown);
      api.off("pointerUp", onPointerUp);
      api.off("slideFocusStart", onSlideFocus);
    };
  }, [api, autoplayDelay, resumeAfter]);

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api]);
  const scrollTo = React.useCallback((i: number) => api?.scrollTo(i), [api]);

  const contextValue = React.useMemo<CarouselContextValue>(
    () => ({
      api,
      viewportRef,
      orientation,
      light,
      reducedMotion,
      selectedIndex: state.selectedIndex,
      scrollSnaps: state.scrollSnaps,
      canScrollPrev: state.canScrollPrev,
      canScrollNext: state.canScrollNext,
      autoplay: autoplayState,
      scrollPrev,
      scrollNext,
      scrollTo,
    }),
    [
      api,
      viewportRef,
      orientation,
      light,
      reducedMotion,
      state,
      autoplayState,
      scrollPrev,
      scrollNext,
      scrollTo,
    ],
  );

  return (
    <CarouselContext.Provider value={contextValue}>
      <div
        data-slot="carousel"
        data-orientation={orientation}
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel"
        className={cn("relative", className)}
        {...rest}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

interface CarouselContentProps extends React.ComponentPropsWithoutRef<"div"> {
  viewportProps?: React.ComponentPropsWithoutRef<"div">;
}

function CarouselContent({
  className,
  children,
  viewportProps,
  ...rest
}: CarouselContentProps) {
  const { viewportRef, orientation } = useCarousel();
  return (
    <div
      {...viewportProps}
      ref={viewportRef}
      data-slot="carousel-viewport"
      data-orientation={orientation}
      className={cn("overflow-hidden", viewportProps?.className)}
    >
      <div
        data-slot="carousel-content"
        data-orientation={orientation}
        className={cn(
          "flex",
          orientation === "horizontal"
            ? "-ms-4 touch-pan-y touch-pinch-zoom items-start"
            : "-mt-4 h-full touch-pan-x touch-pinch-zoom flex-col",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}

type CarouselSlideProps = React.ComponentPropsWithoutRef<"div">;

const CarouselSlide = React.memo(function CarouselSlide({
  className,
  ...rest
}: CarouselSlideProps) {
  const { orientation } = useCarousel();
  return (
    <div
      data-slot="carousel-slide"
      data-orientation={orientation}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-h-0 min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-4" : "pt-4",
        className,
      )}
      {...rest}
    />
  );
});

type CarouselButtonState = { disabled: boolean; direction: "prev" | "next" };

type CarouselNavPosition = "inside" | "outside" | "outside-half" | "none";

const PREV_POSITION_CLASSES: Record<CarouselNavPosition, string> = {
  inside: cn(
    "absolute z-10",
    "data-[orientation=horizontal]:inset-s-4 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:top-4 data-[orientation=vertical]:-translate-x-1/2",
  ),
  outside: cn(
    "absolute z-10",
    "data-[orientation=horizontal]:-inset-s-14 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:-top-14 data-[orientation=vertical]:-translate-x-1/2",
  ),
  "outside-half": cn(
    "absolute z-10",
    "data-[orientation=horizontal]:inset-s-0 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=horizontal]:ltr:-translate-x-1/2 data-[orientation=horizontal]:rtl:translate-x-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:top-0 data-[orientation=vertical]:-translate-x-1/2 data-[orientation=vertical]:-translate-y-1/2",
  ),
  none: "",
};

const NEXT_POSITION_CLASSES: Record<CarouselNavPosition, string> = {
  inside: cn(
    "absolute z-10",
    "data-[orientation=horizontal]:inset-e-4 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:bottom-4 data-[orientation=vertical]:-translate-x-1/2",
  ),
  outside: cn(
    "absolute z-10",
    "data-[orientation=horizontal]:-inset-e-14 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:-bottom-14 data-[orientation=vertical]:-translate-x-1/2",
  ),
  "outside-half": cn(
    "absolute z-10",
    "data-[orientation=horizontal]:inset-e-0 data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-y-1/2",
    "data-[orientation=horizontal]:ltr:translate-x-1/2 data-[orientation=horizontal]:rtl:-translate-x-1/2",
    "data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:bottom-0 data-[orientation=vertical]:-translate-x-1/2 data-[orientation=vertical]:translate-y-1/2",
  ),
  none: "",
};

interface CarouselPrevProps extends useRender.ComponentProps<
  "button",
  CarouselButtonState
> {
  position?: CarouselNavPosition;
  disabled?: boolean;
}

function CarouselPrev({
  className,
  position = "inside",
  disabled: disabledProp,
  render,
  ...props
}: CarouselPrevProps) {
  const { scrollPrev, canScrollPrev, orientation } = useCarousel();
  const disabled = (disabledProp ?? false) || !canScrollPrev;
  const state: CarouselButtonState = { disabled, direction: "prev" };

  const trigger = useRender({
    defaultTagName: "button",
    render,
    state,
    props: mergeProps<"button">(
      {
        type: "button",
        "data-slot": "carousel-prev",
        "data-disabled": disabled || undefined,
        "aria-label": "Previous slide",
        disabled,
        onClick: scrollPrev,
        suppressHydrationWarning: true,
      } as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>,
      props,
    ),
  });

  return (
    <div
      data-slot="carousel-prev-positioner"
      data-orientation={orientation}
      className={cn(PREV_POSITION_CLASSES[position], className)}
      suppressHydrationWarning
    >
      {trigger}
    </div>
  );
}

interface CarouselNextProps extends useRender.ComponentProps<
  "button",
  CarouselButtonState
> {
  position?: CarouselNavPosition;
  disabled?: boolean;
}

function CarouselNext({
  className,
  position = "inside",
  disabled: disabledProp,
  render,
  ...props
}: CarouselNextProps) {
  const { scrollNext, canScrollNext, orientation } = useCarousel();
  const disabled = (disabledProp ?? false) || !canScrollNext;
  const state: CarouselButtonState = { disabled, direction: "next" };

  const trigger = useRender({
    defaultTagName: "button",
    render,
    state,
    props: mergeProps<"button">(
      {
        type: "button",
        "data-slot": "carousel-next",
        "data-disabled": disabled || undefined,
        "aria-label": "Next slide",
        disabled,
        onClick: scrollNext,
        suppressHydrationWarning: true,
      } as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>,
      props,
    ),
  });

  return (
    <div
      data-slot="carousel-next-positioner"
      data-orientation={orientation}
      className={cn(NEXT_POSITION_CLASSES[position], className)}
      suppressHydrationWarning
    >
      {trigger}
    </div>
  );
}

interface CarouselPaginationProps extends React.ComponentPropsWithoutRef<"div"> {
  orientation?: CarouselOrientation;
  light?: boolean;
}

function CarouselPagination({
  className,
  orientation = "horizontal",
  light: lightProp,
  ...rest
}: CarouselPaginationProps) {
  const {
    scrollSnaps,
    selectedIndex,
    scrollTo,
    autoplay,
    reducedMotion,
    light: ctxLight,
  } = useCarousel();
  const light = lightProp ?? ctxLight;

  if (scrollSnaps.length <= 1) return null;
  const isHorizontal = orientation === "horizontal";

  return (
    <div
      data-slot="carousel-pagination"
      data-orientation={orientation}
      role="group"
      aria-label="Choose slide to display"
      className={cn(
        "flex gap-2 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...rest}
    >
      {scrollSnaps.map((snap, index) => {
        const isActive = index === selectedIndex;
        const renderAutoplay =
          isActive && autoplay !== null && autoplay.isPlaying && !reducedMotion;
        return (
          <button
            key={snap}
            type="button"
            aria-current={isActive ? "true" : undefined}
            aria-label={`Go to slide ${index + 1}`}
            data-slot="carousel-pagination-bullet"
            data-orientation={orientation}
            data-active={isActive || undefined}
            data-autoplay={renderAutoplay || undefined}
            onClick={() => scrollTo(index)}
            className={cn(
              "cursor-pointer rounded-full outline-offset-1",
              isHorizontal ? "h-1.5" : "w-1.5",
              light ? "outline-ring-light" : "outline-ring",
              "motion-safe:transition-[width,height,background-color] motion-safe:duration-300",
              !isActive && (light ? "bg-white/25" : "bg-border-strong"),
              !isActive && (isHorizontal ? "w-1.5" : "h-1.5"),
              isActive &&
                !renderAutoplay &&
                (light ? "bg-white" : "bg-primary"),
              isActive && !renderAutoplay && (isHorizontal ? "w-5" : "h-5"),
              renderAutoplay && "relative overflow-hidden",
              renderAutoplay && (light ? "bg-white/25" : "bg-border-strong"),
              renderAutoplay && (isHorizontal ? "w-10" : "h-10"),
            )}
          >
            {renderAutoplay && autoplay ? (
              <CarouselAutoplayIndicator
                key={autoplay.cycleId}
                delay={autoplay.delay}
                isPlaying={autoplay.isPlaying}
                light={light}
                orientation={orientation}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

interface CarouselAutoplayIndicatorProps {
  delay: number;
  isPlaying: boolean;
  light: boolean;
  orientation: CarouselOrientation;
}

function CarouselAutoplayIndicator({
  delay,
  isPlaying,
  light,
  orientation,
}: CarouselAutoplayIndicatorProps) {
  const [armed, setArmed] = React.useState(false);

  React.useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  const isHorizontal = orientation === "horizontal";
  const fillValue = armed && isPlaying ? 1 : 0;

  return (
    <span
      aria-hidden="true"
      data-slot="carousel-pagination-indicator"
      data-orientation={orientation}
      data-playing={isPlaying || undefined}
      className={cn(
        "absolute inset-0 rounded-full motion-safe:transition-transform motion-safe:ease-linear",
        isHorizontal ? "origin-left rtl:origin-right" : "origin-top",
        light ? "bg-white" : "bg-primary",
      )}
      style={{
        transitionDuration: `${delay}ms`,
        transform: isHorizontal ? `scaleX(${fillValue})` : `scaleY(${fillValue})`,
      }}
    />
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselSlide,
  CarouselPrev,
  CarouselNext,
  CarouselPagination,
  useCarousel,
};
export type {
  CarouselProps,
  CarouselContentProps,
  CarouselSlideProps,
  CarouselPrevProps,
  CarouselNextProps,
  CarouselPaginationProps,
  CarouselApi,
  CarouselOptions,
  CarouselPlugin,
  CarouselAutoplayOptions,
  CarouselOrientation,
  CarouselContextValue,
  CarouselAutoplayState,
  CarouselAutoplayIndicatorProps,
  CarouselButtonState,
  CarouselNavPosition,
};

export default Carousel;
