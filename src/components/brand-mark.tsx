import Link from "next/link";

export function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="Lived home"
      className="display-font text-[33px] leading-none font-bold tracking-[-0.09em] text-[#111827]"
    >
      lived<span className="text-[#1e46c4]">.</span>
    </Link>
  );
}
