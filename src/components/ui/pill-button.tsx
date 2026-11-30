import * as React from "react"
import { cn } from "@/lib/utils"
import styles from "./pill-button.module.css"

export interface PillButtonProps extends React.ComponentPropsWithRef<"button"> {
  /** one square icon, drawn at the text's line height */
  icon?: React.ReactNode
  iconPosition?: "start" | "end"
}

/**
 * PillButton — the icon is concentric with the round end, and text next to a
 * curve gets the extra space the curve visually takes away.
 *
 * Restyle with --pill-bg, --pill-bg-hover, --pill-fg, --pill-line, --pill-focus.
 * Resize with font-size, --py, --px. Soften the corners with --pill-radius.
 * An icon-only button comes out as a circle; give it an aria-label.
 */
export function PillButton({
  icon,
  iconPosition = "start",
  className,
  children,
  type = "button",
  ...props
}: PillButtonProps) {
  const iconSlot = icon && (
    <span className={styles.icon} aria-hidden="true">
      {icon}
    </span>
  )

  return (
    <button type={type} className={cn(styles.button, className)} {...props}>
      {iconPosition === "start" && iconSlot}
      {children && <span className={styles.label}>{children}</span>}
      {iconPosition === "end" && iconSlot}
    </button>
  )
}
