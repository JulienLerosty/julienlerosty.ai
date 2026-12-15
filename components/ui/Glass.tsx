import { forwardRef, ReactNode, HTMLAttributes } from "react";
import { clsx } from "clsx";

type Props = HTMLAttributes<HTMLDivElement> & {
  // "solid": the glass border and glow on an opaque surface, for dialogs, so
  // the page behind never shows through the panel (issue #2, QA B2).
  variant?: "default" | "strong" | "solid";
  children: ReactNode;
};

const VARIANT_CLASS = {
  default: "glass",
  strong: "glass-strong",
  solid: "glass-solid",
} as const;

export const Glass = forwardRef<HTMLDivElement, Props>(function Glass(
  { variant = "default", className, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={clsx(VARIANT_CLASS[variant], className)}
      {...rest}
    >
      {children}
    </div>
  );
});
