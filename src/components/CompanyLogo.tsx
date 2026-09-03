import Image from "next/image";
import { LOGOS } from "@/lib/logos";

export default function CompanyLogo({
  companyKey,
  name,
}: {
  companyKey: string;
  name: string;
}) {
  const logo = LOGOS[companyKey];

  return (
    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-rule bg-paper sm:h-16 sm:w-16">
      {logo?.src ? (
        <Image
          src={logo.src}
          alt={`${name} logo`}
          width={logo.width}
          height={logo.height}
          sizes="64px"
          className="h-auto w-9 object-contain sm:w-10"
        />
      ) : (
        <span
          aria-hidden
          className="display text-[20px] leading-none text-muted sm:text-[22px]"
        >
          {logo?.monogram ?? name.slice(0, 1)}
        </span>
      )}
    </span>
  );
}
