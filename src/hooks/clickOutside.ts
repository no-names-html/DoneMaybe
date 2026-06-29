import { useEffect } from "react";

/**
 * useClickOutside
 *
 * Хук для відслідковування кліку поза межами переданого елемента.
 * Викликає переданий callback, якщо клік відбувся за межами ref.
 *
 * Використовується для:
 * - додавання колонок
 * - додавання карток
 * - закриття модалок та дропдаунів
 */

export function useClickOutside<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  handler: () => void,
) {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      if (!ref.current) return;
      if (ref.current.contains(event.target as Node)) return;

      handler();
    };

    document.addEventListener("mousedown", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
    };
  }, [ref, handler]);
}
