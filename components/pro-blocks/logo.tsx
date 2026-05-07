import Image from "next/image";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <Image
      src="/smartweb-logo.png"
      alt="SmartWeb Care IT Solutions"
      width={120}
      height={60}
      priority
      className={`h-auto w-auto ${className || ""}`}
    />
  );
};
