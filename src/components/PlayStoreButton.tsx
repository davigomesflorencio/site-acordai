import { PLAY_STORE_URL } from "../data/content";

interface PlayStoreButtonProps {
  label: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PlayStoreButton({
  label,
  size = "md",
  className = "",
}: Readonly<PlayStoreButtonProps>) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3 text-sm sm:text-base gap-2.5",
    lg: "px-7 py-3.5 text-base gap-3",
  }[size];

  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-mint text-[#04241f] font-semibold shadow-lg shadow-mint/15 transition hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${sizeClasses} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 h-4 shrink-0 fill-current"
      >
        <path d="M3.609 1.814 13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.15c0-.517.224-.995.609-1.336Zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635Zm3.199-3.199 2.807 1.626c.77.446.77 1.286 0 1.732l-2.807 1.626-2.548-2.492 2.548-2.492ZM5.864 2.658l10.937 6.333-2.302 2.302-8.635-8.635Z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
