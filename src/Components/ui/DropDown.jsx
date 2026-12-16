import { UpIcon } from "../icons";
import { GlassMenu, GlassMenuContent, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger } from "../liquid-glass/glass-menu";

export default function AnimatedDropdown({ items, value, onSelect, label }) {
      const current = items.find((item) => item.value === value);
      return (
            <GlassMenu>
                  <GlassMenuTrigger aria-label={`${label}: ${current?.name}`}>
                        {current?.name} <UpIcon className="rotate-180" />
                  </GlassMenuTrigger>
                  <GlassMenuContent align="start" className="z-[60] font-primary">
                        <GlassMenuRadioGroup value={value} onValueChange={onSelect} aria-label={label}>
                              {items.map((item) => (
                                    <GlassMenuRadioItem key={item.value} value={item.value} closeOnSelect>{item.name}</GlassMenuRadioItem>
                              ))}
                        </GlassMenuRadioGroup>
                  </GlassMenuContent>
            </GlassMenu>
      );
}
