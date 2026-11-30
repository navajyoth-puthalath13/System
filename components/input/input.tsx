import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * @name input
 * @description Input — a single-line text field. Three sizes (sm/md/lg) and four
 * validation states (default, error, warning, success). Focused and Filled are
 * runtime conditions, not props: the border turns blue-700 on :focus and the
 * entered value renders in text-value regardless of state. Label, field, and
 * helper/validation text are one composed unit. Colors, typography, radius and
 * focus ring consume design-system tokens only.
 * @type registry:ui
 * @dependencies utils
 *
 * Focus — two distinct treatments that are NOT interchangeable:
 *   1. Active border: on :focus the field border becomes border-focus (blue-700),
 *      signalling the field is active and ready for text entry. Fires for BOTH
 *      pointer and keyboard focus. In a validation state (error/warning/success)
 *      the status border is kept on focus — the error is never hidden — so the
 *      blue active border applies to the default state only.
 *   2. Keyboard focus ring: the global indigo-600 ring (2px, 4px offset) is added
 *      ONLY when the field is reached by keyboard (Tab/Shift-Tab/arrows), never on a
 *      mouse click. The 4px offset places it outside the field border with a clear
 *      gap, so the two indicators read separately and never conflict.
 *
 * Why modality is tracked in JS, not `:focus-visible`: browsers match
 * `:focus-visible` on a text field for POINTER focus too (text entry always wants a
 * visible caret target), so a CSS `focus-visible:` ring would also show on click —
 * exactly the doubled indicator we want to avoid. We instead record the last input
 * modality globally and expose the ring only for keyboard focus. (Button can keep
 * `:focus-visible` because non-text controls don't match it on click.)
 * The value color is text-value (gray-800) in every state — validation changes the
 * border and the helper text, never the value color.
 */

// --- keyboard-modality tracker (shared, installed once) --------------------
// `hadKeyboardEvent` is true immediately after a key press and false after any
// pointer press, so on focus we know whether the field was reached by keyboard.
let hadKeyboardEvent = false;
let modalityListenersInstalled = false;
function installModalityListeners() {
  if (modalityListenersInstalled || typeof window === "undefined") return;
  modalityListenersInstalled = true;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.altKey || e.ctrlKey) return; // ignore shortcuts
    hadKeyboardEvent = true;
  };
  const onPointer = () => {
    hadKeyboardEvent = false;
  };
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("mousedown", onPointer, true);
  window.addEventListener("pointerdown", onPointer, true);
  window.addEventListener("touchstart", onPointer, true);
}
const inputVariants = cva(
  [
    "w-full rounded-[8px] border border-solid bg-background-default text-text-value",
    "transition-[color,background-color,border-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
    "placeholder:text-text-disabled",
    // Default outline is suppressed; the indigo keyboard ring is applied in JS
    // (keyboard focus only) via `keyboardRing` below, never on pointer focus.
    "outline-none",
    "disabled:cursor-not-allowed disabled:bg-background-muted disabled:text-text-disabled disabled:border-border-default disabled:placeholder:text-text-disabled",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-[14px] leading-[16px]",
        md: "h-10 px-3 text-[14px] leading-[16px]",
        lg: "h-12 px-4 text-[16px] leading-[18px]",
      },
      state: {
        // Default: neutral border, turns blue-700 while focused (active/ready).
        default: "border-border-default focus:border-border-focus",
        // Validation states keep their status border on focus (never hide the signal).
        error: "border-border-negative-strong",
        warning: "border-border-warning-strong",
        success: "border-border-positive-strong",
      },
    },
    defaultVariants: { size: "md", state: "default" },
  }
);

const labelVariants = cva("font-medium text-text-primary select-none", {
  variants: {
    size: {
      sm: "text-[12px] leading-[16px]",
      md: "text-[14px] leading-[16px]",
      lg: "text-[14px] leading-[16px]",
    },
    disabled: { true: "text-text-disabled", false: "" },
  },
  defaultVariants: { size: "md", disabled: false },
});

const helperVariants = cva("", {
  variants: {
    size: {
      sm: "text-[12px] leading-[16px]",
      md: "text-[12px] leading-[16px]",
      lg: "text-[14px] leading-[16px]",
    },
    state: {
      default: "text-text-secondary",
      error: "text-text-error",
      warning: "text-text-warning",
      success: "text-text-success",
    },
  },
  defaultVariants: { size: "md", state: "default" },
});

type InputFieldVariants = VariantProps<typeof inputVariants>;

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    InputFieldVariants {
  /** Visible label rendered above the field. */
  label?: string;
  /** Helper / validation message rendered below the field. Color follows `state`. */
  helperText?: string;
  /** Marks the field required — adds the required attribute and a visual asterisk. */
  required?: boolean;
}

let autoId = 0;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, size, state = "default", label, helperText, id, required, disabled, onFocus, onBlur, ...props },
    ref
  ) => {
    // Stable fallback id so label + aria-describedby wire up without a passed id.
    const reactId = React.useId?.();
    const inputId = id ?? reactId ?? `input-${++autoId}`;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const isError = state === "error";

    // Keyboard-only focus ring: install the modality tracker, then show the ring
    // on focus only when the field was reached by keyboard (not by a mouse click).
    const [keyboardFocus, setKeyboardFocus] = React.useState(false);
    React.useEffect(installModalityListeners, []);
    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setKeyboardFocus(hadKeyboardEvent);
      onFocus?.(e);
    };
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setKeyboardFocus(false);
      onBlur?.(e);
    };

    return (
      <div className="flex flex-col">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(labelVariants({ size, disabled: !!disabled }), "mb-1.5")}
          >
            {label}
            {required && (
              <span className="text-text-error" aria-hidden="true">
                {" *"}
              </span>
            )}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={isError || undefined}
          aria-describedby={helperId}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={cn(
            inputVariants({ size, state }),
            // Indigo keyboard ring — keyboard focus only (see modality note above).
            keyboardFocus &&
              "outline-2 outline-solid outline-offset-4 outline-[var(--indigo-600)]",
            className
          )}
          {...props}
        />
        {helperText && (
          <p id={helperId} className={cn(helperVariants({ size, state }), "mt-1")}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };
