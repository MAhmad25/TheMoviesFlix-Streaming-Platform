import { GlassBadge } from "../liquid-glass/glass-badge";

const labels = { movie: "Movie", tv: "Series", person: "Person" };

export default function MediaBadge({ type }) {
      return <GlassBadge speed={0.16} className="bg-[#ffb56b]! text-[#300b07]">{labels[type] || type}</GlassBadge>;
}
