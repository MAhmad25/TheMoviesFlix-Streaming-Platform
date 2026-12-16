import { startTransition, useOptimistic } from "react";
import { Link, useLocation } from "react-router-dom";
import { Tabs } from "radix-ui";
import { HomeIcon, MovieIcon, PeopleIcon, TvIcon } from "../icons";
import { play } from "cuelume";
import { GlassLens } from "../liquid-glass/glass-lens";
import { useReducedMotion } from "./carousel-utils/use-reduced-motion";
import DiscoverSearch from "./DiscoverSearch";

const TABS = [
      { to: "/", label: "Home", icon: HomeIcon },
      { to: "/trending", label: "Movies", icon: MovieIcon, detail: "/movie/" },
      { to: "/tv", label: "TV Shows", icon: TvIcon, detail: "/tv/" },
      { to: "/people", label: "People", icon: PeopleIcon, detail: "/person/" },
];

export default function DiscoverNav() {
      const { pathname } = useLocation();
      const reducedMotion = useReducedMotion();
      const current = TABS.find(({ to, detail }) => pathname === to || (detail && pathname.startsWith(detail)))?.to;
      const [active, selectTab] = useOptimistic(current);
      if (pathname.includes("/watch") || pathname.includes("/trailer")) return null;

      return (
            <nav aria-label="Discover navigation" className="discover-nav fixed inset-x-0 z-50 mx-auto flex w-fit items-center gap-3 font-primary">
                  <DiscoverSearch key={pathname} />
                  <Tabs.Root value={active ?? ""} activationMode="manual">
                        <Tabs.List
                              aria-label="Browse MoviesFlix"
                              data-glass-host=""
                              className="group/tabs relative isolate flex items-center gap-1 rounded-full bg-[#260b08]/90 p-1 shadow-lg ring-1 ring-white/20 backdrop-blur-sm"
                        >
                              <GlassLens value={active} disabled={reducedMotion} />
                              {TABS.map(({ to, label, icon: Icon }) => (
                                    <Tabs.Trigger key={to} value={to} asChild>
                                          <Link
                                                to={to}
                                                aria-label={label}
                                                aria-current={active === to ? "page" : undefined}
                                                onClick={(event) => {
                                                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                                                      startTransition(() => selectTab(to));
                                                      play("press");
                                                      window.scrollTo(0, 0);
                                                }}
                                                onKeyDown={(event) => {
                                                      if (event.key === " ") {
                                                            event.preventDefault();
                                                            event.currentTarget.click();
                                                      }
                                                }}
                                                className="relative flex h-10 w-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white/75 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ffb196] data-[state=active]:text-[#240805] group-data-[glass-traveling]/tabs:text-white sm:w-auto sm:px-5"
                                          >
                                                {active === to && (
                                                      <span aria-hidden="true" data-glass-highlight="" className="absolute inset-0 rounded-full bg-[#ff7949] group-data-[glass-moving]/tabs:opacity-0" />
                                                )}
                                                <Icon className="relative z-20 size-6" />
                                                <span className="relative z-20 hidden sm:inline">{label}</span>
                                          </Link>
                                    </Tabs.Trigger>
                              ))}
                        </Tabs.List>
                  </Tabs.Root>
            </nav>
      );
}
