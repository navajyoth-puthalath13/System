import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Input } from "./input";

/**
 * Stories for the Input component. Every story renders the real
 * `components/input/input.tsx` — no state-specific reimplementation. Focused is a
 * CSS pseudo-class, demonstrated with storybook-addon-pseudo-states; Filled is
 * shown by giving the field a defaultValue.
 */
const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Single-line text field with label and helper/validation text. Three sizes (sm/md/lg) and four validation states (default, error, warning, success). The field border turns blue-700 on focus (active/ready); the global indigo-600 ring is added on keyboard focus. Entered value is always text-value — validation changes the border and helper text, never the value color.",
      },
    },
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
      description: "Control height / padding / type scale.",
      table: { defaultValue: { summary: "md" } },
    },
    state: {
      control: "inline-radio",
      options: ["default", "error", "warning", "success"],
      description: "Validation state — drives border + helper-text color.",
      table: { defaultValue: { summary: "default" } },
    },
    label: { control: "text", description: "Label above the field." },
    helperText: { control: "text", description: "Helper / validation text below the field." },
    placeholder: { control: "text", description: "Placeholder shown when empty." },
    required: { control: "boolean", description: "Marks the field required." },
    disabled: { control: "boolean", description: "Non-interactive state." },
  },
  args: {
    size: "md",
    state: "default",
    label: "Email address",
    placeholder: "you@example.com",
    helperText: "We'll never share your email.",
    required: false,
    disabled: false,
  },
  render: (args) => (
    <div style={{ width: 280 }}>
      <Input {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive — change any prop from the Controls panel. */
export const Playground: Story = {};

/* -------------------------------------------------------------------- Sizes */

export const Sizes: Story = {
  parameters: { controls: { include: ["state", "disabled"] } },
  render: ({ ...args }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 280 }}>
      <Input {...args} size="sm" label="Small" helperText="sm — 32px" />
      <Input {...args} size="md" label="Medium" helperText="md — 40px" />
      <Input {...args} size="lg" label="Large" helperText="lg — 48px" />
    </div>
  ),
};

/* ------------------------------------------------------------------- States */
// Focused is a pseudo-class — forced here via `parameters.pseudo`.

export const Default: Story = {};
/**
 * Focused — the blue-700 active border (shown here via forced `:focus`). The
 * indigo-600 keyboard ring is modality-driven: it appears on real keyboard focus
 * (Tab into the field), not on a mouse click or a forced pseudo-state.
 */
export const Focused: Story = {
  args: { helperText: "Active — blue-700 border" },
  parameters: { pseudo: { focus: true } },
};
export const Filled: Story = { args: { defaultValue: "jane@acme.com" } };
export const Error: Story = {
  args: { state: "error", defaultValue: "not-an-email", helperText: "Enter a valid email address." },
};
export const Warning: Story = {
  args: { state: "warning", defaultValue: "jane@acme", helperText: "This domain looks incomplete." },
};
export const Success: Story = {
  args: { state: "success", defaultValue: "jane@acme.com", helperText: "Looks good." },
};
export const Disabled: Story = { args: { disabled: true, defaultValue: "jane@acme.com" } };

/** All six states at a glance (focused forced via pseudo-states on #state-focused). */
export const States: Story = {
  parameters: {
    controls: { include: ["size"] },
    // Blue active border is :focus-driven; the indigo ring is keyboard-only (JS),
    // so it isn't forced here — Tab into a field in the Playground to see it.
    pseudo: { focus: ["#state-focused"] },
  },
  render: ({ ...args }) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 280px)",
        gap: 24,
        alignItems: "start",
      }}
    >
      <Input {...args} label="Default" placeholder="Placeholder" helperText="Helper text" state="default" />
      <Input id="state-focused" {...args} label="Focused" defaultValue="Typing…" helperText="Active — blue-700 border" state="default" />
      <Input {...args} label="Filled" defaultValue="jane@acme.com" helperText="Helper text" state="default" />
      <Input {...args} label="Error" defaultValue="not-an-email" helperText="Enter a valid email address." state="error" />
      <Input {...args} label="Warning" defaultValue="jane@acme" helperText="This domain looks incomplete." state="warning" />
      <Input {...args} label="Success" defaultValue="jane@acme.com" helperText="Looks good." state="success" />
    </div>
  ),
};
