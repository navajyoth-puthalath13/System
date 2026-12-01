import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * @name textarea
 * @description Textarea — a multi-line text field. Four validation states
 * (default, error, warning, success); Focused, Filled and Disabled are runtime
 * conditions, not props. Label, text-entry box, character counter and
 * helper/validation text are one composed unit. It reuses the Input color system
 * verbatim — same border, focus, validation and disabled tokens — so a field
 * means the same thing whether it is single- or multi-line. Colors, typography,
 * radius and focus ring consume design-system tokens only.
 * @type registry:ui
 * @dependencies utils
 *
 * Focus — identical to Input, two distinct treatments that are NOT interchangeable:
 *   1. Active border: on focus the box border becomes border-focus (blue-700),
 *      signalling it is active and ready for text entry. Fires for BOTH pointer and
 *      keyboard focus. In a validation state the status border is kept on focus —
 *      the error is never hidden — so the blue active border applies to default only.
 *   2. Keyboard focus ring: the global indigo-600 ring (2px, 4px offset) is added
 *      ONLY when the box is reached by keyboard (Tab/Shift-Tab), never on a mouse
 *      click. The 4px offset places it outside the box border with a clear gap.
 *
 * The character counter sits inside the box at the bottom-right and never overlaps
 * entered text (the text column reserves bottom space for it). It reads
 * `<current>/<max>` and updates as the value changes; maxLength defaults to 500 and
 * is enforced natively. The value color is text-value (gray-800) in every state.
 */

// --- keyboard-modality tracker (shared with Input; installed once) ---------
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

// The bordered box. Padding — top 12, left 16, right 12 — matches the Figma spec;
// bottom space is reserved on the <textarea> itself (pb-8) so text clears the
// counter. focus-within paints the blue active border; validation borders are kept.
const boxVariants = cva(
  [
    "relative w-full rounded-[8px] border border-solid bg-background-default",
    "transition-[color,background-color,border-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
    // Default outline suppressed; the indigo keyboard ring is applied in JS.
    "outline-none",
    "has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:bg-background-muted has-[textarea:disabled]:border-border-default",
  ],
  {
    variants: {
      state: {
        default: "border-border-default focus-within:border-border-focus",
        error: "border-border-negative-strong",
        warning: "border-border-warning-strong",
        success: "border-border-positive-strong",
      },
    },
    defaultVariants: { state: "default" },
  }
);

const labelVariants = cva("font-medium text-text-primary select-none text-[14px] leading-[16px]", {
  variants: {
    disabled: { true: "text-text-disabled", false: "" },
  },
  defaultVariants: { disabled: false },
});

const helperVariants = cva("text-[12px] leading-[16px]", {
  variants: {
    state: {
      default: "text-text-secondary",
      error: "text-text-error",
      warning: "text-text-warning",
      success: "text-text-success",
    },
  },
  defaultVariants: { state: "default" },
});

type BoxVariants = VariantProps<typeof boxVariants>;

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    BoxVariants {
  /** Visible label rendered above the box. */
  label?: string;
  /** Helper / validation message rendered below the box. Color follows `state`. */
  helperText?: string;
  /** Marks the field required — adds the required attribute and a visual asterisk. */
  required?: boolean;
  /** Maximum character count. Drives the counter denominator and is enforced natively. Default 500. */
  maxLength?: number;
  /** Show the character counter inside the box (bottom-right). Default true. */
  showCount?: boolean;
}

let autoId = 0;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      state = "default",
      label,
      helperText,
      id,
      required,
      disabled,
      maxLength = 500,
      showCount = true,
      value,
      defaultValue,
      onFocus,
      onBlur,
      onChange,
      ...props
    },
    ref
  ) => {
    const reactId = React.useId?.();
    const fieldId = id ?? reactId ?? `textarea-${++autoId}`;
    const helperId = helperText ? `${fieldId}-helper` : undefined;
    const countId = showCount ? `${fieldId}-count` : undefined;
    const isError = state === "error";

    // Character count — initialised from the value / defaultValue, updated on change.
    const initial = String(value ?? defaultValue ?? "").length;
    const [count, setCount] = React.useState(initial);
    React.useEffect(() => {
      if (value !== undefined) setCount(String(value).length);
    }, [value]);

    // Keyboard-only focus ring (identical modality logic to Input).
    const [keyboardFocus, setKeyboardFocus] = React.useState(false);
    React.useEffect(installModalityListeners, []);
    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setKeyboardFocus(hadKeyboardEvent);
      onFocus?.(e);
    };
    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setKeyboardFocus(false);
      onBlur?.(e);
    };
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCount(e.target.value.length);
      onChange?.(e);
    };

    const describedBy = [helperId, countId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="flex flex-col">
        {label && (
          <label htmlFor={fieldId} className={cn(labelVariants({ disabled: !!disabled }), "mb-2")}>
            {label}
            {required && (
              <span className="text-text-error" aria-hidden="true">
                {" *"}
              </span>
            )}
          </label>
        )}
        <div
          className={cn(
            boxVariants({ state }),
            // Indigo keyboard ring — keyboard focus only (see modality note above).
            keyboardFocus &&
              "outline-2 outline-solid outline-offset-4 outline-[var(--indigo-600)]",
            className
          )}
        >
          <textarea
            ref={ref}
            id={fieldId}
            disabled={disabled}
            required={required}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={isError || undefined}
            aria-describedby={describedBy}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(
              // h-24 (96px) box; pt-3/pl-4/pr-3 per spec, pb-8 reserves space for the counter.
              "block w-full min-h-24 resize-y bg-transparent text-text-value",
              "pt-3 pl-4 pr-3 pb-8 text-[14px] leading-[18px] outline-none",
              "placeholder:text-text-disabled",
              "disabled:cursor-not-allowed disabled:text-text-disabled disabled:placeholder:text-text-disabled"
            )}
            {...props}
          />
          {showCount && (
            <span
              id={countId}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute bottom-2.5 right-3 text-[12px] leading-[16px] tabular-nums",
                disabled ? "text-text-disabled" : "text-text-secondary"
              )}
            >
              {count}/{maxLength}
            </span>
          )}
        </div>
        {helperText && (
          <p id={helperId} className={cn(helperVariants({ state }), "mt-1")}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea, boxVariants as textareaVariants };
