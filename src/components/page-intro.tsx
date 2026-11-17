import type { ReactNode } from "react";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  action,
}: PageIntroProps) {
  return (
    <div className="mb-10 flex flex-col gap-6 border-b border-[#d9d8ca] pb-9 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-[740px]">
        <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#9a4f4a] uppercase">
          {eyebrow}
        </p>
        <h1 className="display-font max-w-[760px] text-[45px] leading-[0.98] tracking-[-0.07em] sm:text-[64px]">
          {title}
        </h1>
        <p className="mt-5 max-w-[620px] text-[16px] leading-7 text-[#6f756c]">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}
