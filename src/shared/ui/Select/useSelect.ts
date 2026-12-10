import { useEffect, useRef, useState } from "react";
import type { SelectOption } from "./types";

export function useSelect(
  value: string,
  options: SelectOption[],
  onChange: (value: string) => void
) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (
        rootRef.current &&
        event.target instanceof Node &&
        !rootRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const selected = options.find((option) => option.value === value);

  const toggle = () => setOpen((prev) => !prev);
  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  return { open, rootRef, selected, toggle, choose };
}
