import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Checkbox } from "./checkbox";

/**
 * Stories for the Checkbox component. Every story renders the real
 * `components/checkbox/checkbox.tsx` — no state-specific reimplementation. Focused is
 * a pseudo-class, demonstrated with storybook-addon-pseudo-states; Indeterminate is a
 * native property set from the `indeterminate` prop.
 */
const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A native 20×20 checkbox with an optional label. Selection (checked / indeterminate), focus, disabled, and an error validation flag all combine on one native <input type=\"checkbox\"> — no custom interaction. Unchecked is background-muted (gray-50) with a border-subtle (gray-100) border; checked and indeterminate fill with action-primary and show a white indicator; error shows a border-negative-strong border; the keyboard focus ring is indigo-600. No new tokens are introduced.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Label beside the box." },
    checked: { control: "boolean", description: "Controlled checked state." },
    defaultChecked: { control: "boolean", description: "Uncontrolled initial checked state." },
    indeterminate: { control: "boolean", description: "Partially-selected (native indeterminate)." },
    error: { control: "boolean", description: "Validation error — red border + aria-invalid." },
    required: { control: "boolean", description: "Marks the field required." },
    disabled: { control: "boolean", description: "Non-interactive state." },
  },
  args: {
    label: "Accept terms and conditions",
    disabled: false,
    error: false,
    required: false,
    indeterminate: false,
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive — toggle any prop from the Controls panel. */
export const Playground: Story = {};

export const Default: Story = { args: { label: "Unchecked" } };
export const Checked: Story = { args: { label: "Checked", defaultChecked: true } };

/**
 * Focused — primary border + indigo-600 keyboard ring (forced here via `:focus-visible`).
 * In real use the ring shows on keyboard focus only (a checkbox is a non-text control,
 * so a mouse click doesn't trigger :focus-visible).
 */
export const Focused: Story = {
  args: { label: "Focused" },
  parameters: { pseudo: { focusVisible: true } },
};

export const Indeterminate: Story = { args: { label: "Indeterminate", indeterminate: true } };
export const Error: Story = { args: { label: "You must accept to continue", error: true } };

export const Disabled: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Checkbox {...args} label="Disabled unchecked" disabled />
      <Checkbox {...args} label="Disabled checked" disabled defaultChecked />
      <Checkbox {...args} label="Disabled indeterminate" disabled indeterminate />
    </div>
  ),
};

/** All six states at a glance (focused forced via pseudo-states on #cb-focused). */
export const States: Story = {
  parameters: {
    controls: { include: [] },
    pseudo: { focusVisible: ["#cb-focused"] },
  },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, auto)", gap: "18px 40px", alignItems: "center" }}>
      <Checkbox label="Default" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox id="cb-focused" label="Focused" />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Error" error />
      <Checkbox label="Disabled" disabled />
    </div>
  ),
};
