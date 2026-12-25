import { startTransition, useOptimistic } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HomeIcon, MovieIcon, PeopleIcon, TvIcon } from "../icons";
import { play } from "cuelume";
import { GlassTabBar } from "../liquid-glass/glass-tab-bar";
import DiscoverSearch from "./DiscoverSearch";

const TABS = [
      { value: "/", label: "Home", icon: HomeIcon },
      { value: "/trending", label: "Movies", icon: MovieIcon, detail: "/movie/" },
      { value: "/tv", label: "TV Shows", icon: TvIcon, detail: "/tv/" },
      { value: "/people", label: "People", icon: PeopleIcon, detail: "/person/" },
];

const ITEMS = TABS.map(({ value, label, icon: Icon }) => ({
      value,
      label,
      icon: <Icon />,
}));

export default function DiscoverNav() {
      const { pathname } = useLocation();
      const navigate = useNavigate();
      const current = TABS.find(({ value, detail }) => pathname === value || (detail && pathname.startsWith(detail)))?.value;
      const [active, selectTab] = useOptimistic(current);

      if (pathname.includes("/watch") || pathname.includes("/trailer")) return null;

      const handleChange = (next) => {
            if (!next || next === current) return;
            play("press");
            window.scrollTo(0, 0);
            startTransition(() => {
                  selectTab(next);
                  navigate(next);
            });
      };

      return (
            <nav aria-label="Discover navigation" className="discover-nav fixed inset-x-0 z-50 mx-auto flex w-fit items-center gap-3 font-primary">
                  <DiscoverSearch key={pathname} />
                  <GlassTabBar
                        aria-label="Browse MoviesFlix"
                        items={ITEMS}
                        value={active ?? ""}
                        onValueChange={handleChange}
                        className="shrink-0"
                        style={{
                              width: "min(18.5rem, calc(100vw - 5rem))",
                              "--tab-bar-accent": "#ff7949",
                        }}
                  />
            </nav>
      );
}
