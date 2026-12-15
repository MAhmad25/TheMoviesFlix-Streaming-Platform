import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import { GlassButton } from "../liquid-glass/glass-button";

export function GlassIconButton({ className = "", ...props }) {
      return <GlassButton size="lg" material="tinted" className={`w-12 bg-[#46160f] px-0! text-white ${className}`} {...props} />;
}

export function GlassCloseButton({ className = "", icon: Icon = X, children, ...props }) {
      return (
            <GlassButton material="clear" tint={0.56} size={children ? "md" : "lg"}
                  className={`glass-close text-white! ${children ? "" : "w-12 px-0!"} ${className}`} {...props}>
                  {children || <Icon aria-hidden="true" />}
            </GlassButton>
      );
}

export function DetailBackButton() {
      const navigate = useNavigate();
      return <GlassCloseButton icon={ArrowLeft} aria-label="Go back" onClick={() => navigate(-1)} className="fixed top-4 right-4 z-10" />;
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
      const tint = primary ? "bg-[#ff7949] text-[#240805]" : "bg-[#542019] text-white";

      return (
            <GlassButton
                  {...props}
                  asChild={Boolean(Component)}
                  material="tinted"
                  size="lg"
                  icon={Icon && <Icon aria-hidden="true" />}
                  iconPosition="start"
                  className={`media-action-button ${tint} ${className}`}
                  onPointerEnter={() => setActive(true)}
                  onPointerLeave={() => setActive(false)}
                  onFocus={() => setActive(true)}
                  onBlur={() => setActive(false)}
            >
                  {Component ? <Component>{children}</Component> : children}
            </GlassButton>
      );
}
