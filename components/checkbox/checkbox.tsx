import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * @name checkbox
 * @description Checkbox — a native, accessible 20×20 checkbox with an optional
 * label. Selection (checked / indeterminate), focus, disabled and an error
 * validation flag combine on one native <input type="checkbox"> — no custom
 * interaction. Colors, typography, radius and focus ring consume design-system
 * tokens only; no new tokens are introduced.
 * @type registry:ui
 * @dependencies utils
 *
 * States (all from native + one `error` flag, never separate components):
 *   Default (unchecked)  bg background-muted (gray-50), border border-strong (gray-400)
 *   Checked              bg + border action-primary, white (text-inverse) check
 *   Indeterminate        bg + border action-primary, white horizontal bar (native .indeterminate)
 *   Focused (keyboard)   border action-primary + indigo-600 ring (2px, 4px offset)
 *   Disabled             not interactive; unchecked → background-muted/border-default,
 *                        checked/indeterminate → action-primary-soft (mirrors Button disabled-primary)
 *   Error                border border-negative-strong, no fill; sets aria-invalid
 *
 * Focus uses :focus-visible (not a JS modality tracker like Input): a checkbox is a
 * non-text control, so browsers don't match :focus-visible on a mouse click — the
 * ring shows for keyboard focus only, exactly as Button relies on.
 */

const boxVariants = cva(
  [
    // peer so the check / dash overlays react to :checked / :indeterminate
    "peer relative shrink-0 appearance-none h-5 w-5 rounded-[6px] border border-solid cursor-pointer",
    "bg-background-muted border-border-strong",
    "transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
    // selected — checked or indeterminate → primary fill + border
    "checked:bg-action-primary checked:border-action-primary",
    "indeterminate:bg-action-primary indeterminate:border-action-primary",
    // keyboard focus — primary border + the global indigo-600 ring
    "outline-none focus-visible:border-action-primary focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-[var(--indigo-600)]",
    // disabled — unchecked neutral; selected fades to action-primary-soft (Button's disabled-primary)
    "disabled:cursor-not-allowed disabled:bg-background-muted disabled:border-border-default",
    "disabled:checked:bg-action-primary-soft disabled:checked:border-action-primary-soft",
    "disabled:indeterminate:bg-action-primary-soft disabled:indeterminate:border-action-primary-soft",
  ],
  {
    variants: {
      error: {
        // error → red border (kept on focus); no fill — error is the invalid, unchecked state
        true: "border-border-negative-strong focus-visible:border-border-negative-strong",
        false: "",
      },
    },
    defaultVariants: { error: false },
  }
);

type BoxVariants = VariantProps<typeof boxVariants>;

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">,
    BoxVariants {
  /** Visible label rendered beside the box (clicking it toggles the checkbox). */
  label?: string;
  /** Partially-selected state — sets the native `indeterminate` property. */
  indeterminate?: boolean;
  /** Marks the field required — sets the attribute and renders a visual asterisk. */
  required?: boolean;
}

let autoId = 0;

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, indeterminate, id, disabled, required, ...props }, ref) => {
    const reactId = React.useId?.();
    const checkboxId = id ?? reactId ?? `checkbox-${++autoId}`;

    // Native indeterminate is a property, not an attribute — set it on the element.
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement, []);
    React.useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = !!indeterminate;
    }, [indeterminate]);

    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          "inline-flex items-center gap-3 select-none",
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        )}
      >
        <span className="relative inline-flex shrink-0">
          <input
            ref={innerRef}
            id={checkboxId}
            type="checkbox"
            disabled={disabled}
            required={required}
            aria-invalid={error || undefined}
            className={cn(boxVariants({ error }), className)}
            {...props}
          />
          {/* checkmark — shown when checked (and not indeterminate) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 text-text-inverse opacity-0 transition-opacity peer-checked:opacity-100 peer-indeterminate:opacity-0"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {/* horizontal bar — shown when indeterminate */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 text-text-inverse opacity-0 transition-opacity peer-indeterminate:opacity-100"
          >
            <path d="M5 12h14" />
          </svg>
        </span>
        {label && (
          <span
            className={cn(
              "text-[16px] leading-[18px]",
              disabled ? "text-text-disabled" : "text-text-primary"
            )}
          >
            {label}
            {required && (
              <span className="text-text-error" aria-hidden="true">
                {" *"}
              </span>
            )}
          </span>
        )}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox, boxVariants as checkboxVariants };
