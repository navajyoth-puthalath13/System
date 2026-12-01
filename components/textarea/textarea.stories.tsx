import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Textarea } from "./textarea";

/**
 * Stories for the Textarea component. Every story renders the real
 * `components/textarea/textarea.tsx` — no state-specific reimplementation. Focused is
 * a focus condition, demonstrated with storybook-addon-pseudo-states; Filled is shown
 * by giving the field a defaultValue (which also seeds the character counter).
 */
const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Multi-line text field with label, character counter and helper/validation text. Four validation states (default, error, warning, success); Focused, Filled and Disabled are runtime conditions. Reuses the Input color system verbatim — the box border turns blue-700 on focus (active/ready) and the global indigo-600 ring is added on keyboard focus. The counter sits inside the box at the bottom-right, reads current/max, and never overlaps the text. Entered value is always text-value.",
      },
    },
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "error", "warning", "success"],
      description: "Validation state — drives border + helper-text color.",
      table: { defaultValue: { summary: "default" } },
    },
    label: { control: "text", description: "Label above the box." },
    helperText: { control: "text", description: "Helper / validation text below the box." },
    placeholder: { control: "text", description: "Placeholder shown when empty." },
    maxLength: { control: "number", description: "Max character count; drives the counter + native limit.", table: { defaultValue: { summary: "500" } } },
    showCount: { control: "boolean", description: "Show the character counter.", table: { defaultValue: { summary: "true" } } },
    required: { control: "boolean", description: "Marks the field required." },
    disabled: { control: "boolean", description: "Non-interactive state." },
  },
  args: {
    state: "default",
    label: "Description",
    placeholder: "Enter a description…",
    helperText: "Informational text",
    maxLength: 500,
    showCount: true,
    required: false,
    disabled: false,
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive — change any prop from the Controls panel. Type to watch the counter. */
export const Playground: Story = {};

/* ------------------------------------------------------------------- States */
// Focused is a pseudo-class — forced here via `parameters.pseudo`.

export const Default: Story = {};
/**
 * Focused — the blue-700 active border (shown here via forced `:focus-within`). The
 * indigo-600 keyboard ring is modality-driven: it appears on real keyboard focus
 * (Tab into the field), not on a mouse click or a forced pseudo-state.
 */
export const Focused: Story = {
  args: { helperText: "Active — blue-700 border" },
  parameters: { pseudo: { focusWithin: true } },
};
export const Filled: Story = {
  args: { defaultValue: "inputed some text on the box", helperText: "Informational text" },
};
export const Error: Story = {
  args: { state: "error", defaultValue: "inputed some text on the box", helperText: "Informational text" },
};
export const Warning: Story = {
  args: { state: "warning", defaultValue: "inputed some text on the box", helperText: "Informational text" },
};
export const Success: Story = {
  args: { state: "success", defaultValue: "inputed some text on the box", helperText: "Informational text" },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "inputed some text on the box", helperText: "Informational text" },
};

/** All seven states at a glance (focused forced via pseudo-states on #ta-focused). */
export const States: Story = {
  parameters: {
    controls: { include: [] },
    pseudo: { focusWithin: ["#ta-focused"] },
  },
  render: ({ ...args }) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 300px)", gap: 24, alignItems: "start" }}>
      <Textarea {...args} label="Default" placeholder="Enter a description…" helperText="Informational text" state="default" />
      <Textarea id="ta-focused" {...args} label="Focused" defaultValue="" helperText="Informational text" state="default" />
      <Textarea {...args} label="Filled" defaultValue="inputed some text on the box" helperText="Informational text" state="default" />
      <Textarea {...args} label="Error" defaultValue="inputed some text on the box" helperText="Informational text" state="error" />
      <Textarea {...args} label="Warning" defaultValue="inputed some text on the box" helperText="Informational text" state="warning" />
      <Textarea {...args} label="Success" defaultValue="inputed some text on the box" helperText="Informational text" state="success" />
      <Textarea {...args} label="Disabled" defaultValue="inputed some text on the box" helperText="Informational text" disabled />
    </div>
  ),
};
