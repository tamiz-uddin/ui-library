import * as React from "react";
import { cn } from "../utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "default" | "dashed" | "text" | "link";
  size?: "large" | "middle" | "small";
  danger?: boolean;
  ghost?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "middle", danger, ghost, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";

    const variants = {
      primary: cn(
        "bg-primary text-white hover:bg-primary-hover active:bg-primary-active",
        danger && "bg-red-500 hover:bg-red-600 active:bg-red-700"
      ),
      default: cn(
        "border border-gray-300 bg-white text-gray-700 hover:text-primary hover:border-primary active:text-primary-active active:border-primary-active",
        danger && "text-red-500 border-red-500 hover:text-red-600 hover:border-red-600 active:text-red-700 active:border-red-700"
      ),
      dashed: "border border-dashed border-gray-300 bg-white text-gray-700 hover:text-primary hover:border-primary",
      text: "bg-transparent hover:bg-gray-100",
      link: "bg-transparent text-primary hover:text-primary-hover underline-offset-4 hover:underline",
    };

    const sizes = {
      large: "h-10 px-6 py-2 text-base",
      middle: "h-8 px-4 py-1",
      small: "h-6 px-2 text-xs",
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
