import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/btn relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium select-none",
    "transition-[background-color,color,border-color,transform] duration-[var(--dur-fast)] ease-out",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        ink: "bg-ink text-paper hover:bg-ink/85",
        go: "bg-go text-ink hover:bg-go-light",
        paper: "bg-paper text-ink hover:bg-white",
        outline: "border border-ink/20 text-ink hover:border-ink/70 hover:bg-ink/[0.03]",
        "outline-night": "border border-on-night/25 text-on-night hover:border-on-night/80",
        ghost: "text-ink hover:bg-ink/5",
      },
      size: {
        sm: "h-10 pl-4 pr-1.5 text-sm",
        md: "h-12 pl-5 pr-1.5 text-[0.95rem]",
        lg: "h-14 pl-6 pr-2 text-base",
        plain: "h-12 px-5 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "ink", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

type OrbTone = "go" | "ink" | "paper";
const ORB: Record<OrbTone, string> = {
  go: "bg-go text-ink",
  ink: "bg-ink text-paper",
  paper: "bg-paper text-ink",
};

const ButtonOrb = ({ children, tone = "go" }: { children: React.ReactNode; tone?: OrbTone }) => (
  <span
    aria-hidden
    className={cn(
      "grid size-9 place-items-center rounded-full transition-transform duration-[var(--dur-base)] ease-out",
      "group-hover/btn:translate-x-0.5 group-hover/btn:-rotate-12 [&_svg]:size-[1.05rem]",
      ORB[tone],
    )}
  >
    {children}
  </span>
);

// eslint-disable-next-line react-refresh/only-export-components
export { Button, ButtonOrb, buttonVariants };
