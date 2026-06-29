import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./MyButton.module.scss";

interface MyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "success"
    | "dark";
  size?: "sm" | "md" | "lg";
}

let MyButton = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: MyButtonProps) => {
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
};

export default MyButton;
