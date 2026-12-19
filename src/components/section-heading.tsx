import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  children?: ReactNode;
};

// Big tight title on the left, the short intro beside it on wide screens. Fades up as it scrolls into view.
export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="reveal mb-10 grid gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="lg:col-span-7">
        <h2 className="display-title">{title}</h2>
      </div>
      {children && <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-5">{children}</p>}
    </div>
  );
}
