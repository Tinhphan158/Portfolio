import { cn } from "@/lib/utils";
import Link from "next/link";

interface INavBarItemProps {
  content: string;
  href: string;
  className?: string;
  isActive?: boolean;
  onClickNav?: () => void;
}

const ItemNavBar = ({
  content,
  href,
  className,
  isActive = false,
  onClickNav,
}: INavBarItemProps) => (
  <Link
    href={href}
    className={cn(
      "text-primary-gray text-[16px] lg:text-[18px] transition-all hover:cursor-pointer hover:text-primary-active relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary-active after:transition-all after:duration-300 hover:after:w-full",
      `${isActive && "text-primary-active underline underline-offset-5"}`,
      className
    )}
    onClick={onClickNav}
  >
    {content}
  </Link>
);

export default ItemNavBar;
