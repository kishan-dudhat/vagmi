import { Icon, type IconName } from "@/components/common/Icon";
import styles from "./IconBadge.module.css";

interface IconBadgeProps {
  name: IconName;
  size?: number;
  /** For placing the badge (grid area, margins). Its diameter comes from --badge-size on any ancestor. */
  className?: string;
}

/** A round espresso badge with a gold icon: the one way feature and contact cards show an icon. */
export function IconBadge({ name, size = 24, className }: IconBadgeProps) {
  return (
    <span className={[styles.badge, className].filter(Boolean).join(" ")}>
      <Icon name={name} size={size} />
    </span>
  );
}
