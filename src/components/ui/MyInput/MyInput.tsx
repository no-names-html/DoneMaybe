import type { InputHTMLAttributes } from "react";
import styles from "./MyInput.module.scss";

interface MyInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
}

let MyInput = ({
  label,
  error,
  size = "md",
  className = "",
  id,
  ...props
}: MyInputProps) => {
  const inputClasses = [
    styles.input,
    styles[size],
    error ? styles.error : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.wrapper}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}
      <input id={id} className={inputClasses} {...props} />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default MyInput;
