const labels = { movie: "Movie", tv: "Series", person: "Person" };

export default function MediaBadge({ type }) {
      return <span className="rounded-full bg-[#ffb56b] px-2.5 py-1 text-xs leading-none font-semibold text-[#300b07]">{labels[type] || type}</span>;
}
