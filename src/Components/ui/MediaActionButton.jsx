import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BackIcon, CloseIcon } from "../icons";
import { GlassButton } from "../liquid-glass/glass-button";
import { Button } from "./Button";

export function IconButton(props) {
      return <Button type="button" size="icon" className="size-12 rounded-full border-white/20 bg-[#46160f] text-white shadow-md transition-colors hover:bg-[#65251b]" {...props} />;
}

export function HomeAction({ as: Link = "a", icon: Icon, primary, className = "", children, ...props }) {
      const tint = primary ? "bg-[#ff7949] text-[#240805] hover:bg-[#ff9168] [&_svg]:brightness-30" : "bg-[#542019] text-white hover:bg-[#703226]";
      return (
            <Button asChild className={`h-12 gap-2 rounded-full border-white/15 px-6 text-[15px] font-semibold transition-colors ${tint} ${className}`}>
                  <Link {...props}><Icon aria-hidden="true" className="size-[22px]" />{children}</Link>
            </Button>
      );
}

export function GlassCloseButton({ className = "", icon: Icon = CloseIcon, children, ...props }) {
      return (
            <GlassButton material="clear" tint={0.56} pull={false} size={children ? "md" : "lg"}
                  className={`glass-close text-white! ${children ? "" : "w-12 px-0! [&_svg]:size-[26px]!"} ${className}`} {...props}>
                  {children || <Icon aria-hidden="true" />}
            </GlassButton>
      );
}

export function DetailBackButton() {
      const navigate = useNavigate();
      return <GlassCloseButton icon={BackIcon} aria-label="Go back" onClick={() => navigate(-1)} className="fixed top-4 right-4 z-10" />;
}

export default function MediaActionButton({
      as: Component,
      icon,
      activeIcon = icon,
      label,
      primary = false,
      className = "",
      children = label,
      ...props
}) {
      const [active, setActive] = useState(false);
      const Icon = active ? activeIcon : icon;
      const tint = primary ? "bg-[#ff7949] text-[#240805] [&_svg]:brightness-30" : "bg-[#542019] text-white";

      return (
            <GlassButton
                  {...props}
                  asChild={Boolean(Component)}
                  material="tinted"
                  pull={false}
                  size="lg"
                  icon={Icon && <Icon aria-hidden="true" />}
                  iconPosition="start"
                  className={`media-action-button [&_svg]:size-5! ${tint} ${className}`}
                  onPointerEnter={() => setActive(true)}
                  onPointerLeave={() => setActive(false)}
                  onFocus={() => setActive(true)}
                  onBlur={() => setActive(false)}
            >
                  {Component ? <Component>{children}</Component> : children}
            </GlassButton>
      );
}
