import "./Select.css";
import type { SelectOption } from "./types";
import { useSelect } from "./useSelect";

export type { SelectOption } from "./types";

interface SelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel?: string;
}

export function Select({ value, options, onChange, ariaLabel }: SelectProps) {
  const { open, rootRef, selected, toggle, choose } = useSelect(
    value,
    options,
    onChange
  );

  return (
    <div className="select" ref={rootRef}>
      <button
        type="button"
        className="select-trigger"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
      >
        <span>{selected ? selected.label : ""}</span>
        <svg
          className={"select-chevron" + (open ? " is-open" : "")}
          viewBox="0 0 12 8"
          width="12"
          height="8"
          aria-hidden="true"
        >
          <path
            d="M1 1.5 6 6.5 11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open ? (
        <ul className="select-menu" role="listbox">
          {options.map((option) => (
            <li key={option.value} role="option" aria-selected={option.value === value}>
              <button
                type="button"
                className={
                  "select-option" + (option.value === value ? " is-selected" : "")
                }
                onClick={() => choose(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
