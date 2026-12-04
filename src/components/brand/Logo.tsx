import Image from "next/image";

export type LogoProps = {
  size?: number;
};

export function Logo({ size = 40 }: LogoProps) {
  return (
    <Image
      src="/brand/hahong-icon.svg"
      alt="โลโก้ HaHong"
      width={size}
      height={size}
      className="shrink-0"
      loading="eager"
    />
  );
}
