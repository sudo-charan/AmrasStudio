import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className="label-eyebrow">{eyebrow}</span>
      <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-5xl lg:text-6xl text-[color:var(--foreground)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-[color:var(--muted-foreground)] text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
