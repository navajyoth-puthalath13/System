import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";

/**
 * Roadmap — a Storybook mirror of the registry's Components list. Shows what's
 * built and what's planned, so the sidebar here matches the registry docs site.
 * Status: Stable (shipped) · Under test (in review) · Planned (not yet built).
 */
type Status = "stable" | "test" | "planned";

const COMPONENTS: { name: string; desc: string; status: Status }[] = [
  { name: "Button", desc: "Primary actions and decisions.", status: "stable" },
  { name: "Input", desc: "Single-line text entry with label and validation.", status: "test" },
  { name: "Icon Button", desc: "Reusable icon-based actions such as close, copy, and send.", status: "planned" },
  { name: "Textarea", desc: "Multi-line text entry; essential for AI prompts.", status: "planned" },
  { name: "Label", desc: "Accessible identification for form controls.", status: "planned" },
  { name: "Checkbox", desc: "Selectable options and settings.", status: "planned" },
  { name: "Radio Group", desc: "Choose one option from a set.", status: "planned" },
  { name: "Switch", desc: "Toggle settings on or off.", status: "planned" },
  { name: "Select", desc: "Choose from a list of options.", status: "planned" },
  { name: "Card", desc: "Group content, responses, and actions.", status: "planned" },
  { name: "Badge", desc: "Show statuses and categories.", status: "planned" },
  { name: "Separator", desc: "Visually divide content into sections.", status: "planned" },
];

const BADGE: Record<Status, { label: string; color: string; border: string }> = {
  stable: { label: "Stable", color: "var(--text-success)", border: "var(--border-positive-strong)" },
  test: { label: "Under review", color: "var(--text-warning)", border: "var(--border-warning-strong)" },
  planned: { label: "Planned", color: "var(--text-muted)", border: "var(--border-default)" },
};

function RoadmapView() {
  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "14px 0",
    borderBottom: "1px solid var(--border-default)",
  };
  return (
    <div style={{ width: "100%", maxWidth: 680, fontFamily: "var(--font-sans, Inter, sans-serif)" }}>
      <h1 style={{ fontSize: 24, fontWeight: 650, letterSpacing: "-0.02em", margin: "0 0 4px", color: "var(--text-primary)" }}>
        Components
      </h1>
      <p style={{ fontSize: 14, color: "var(--text-muted)", margin: "0 0 20px" }}>
        What's shipped and what's next. This list mirrors the registry sidebar.
      </p>
      {COMPONENTS.map((c) => {
        const b = BADGE[c.status];
        const dim = c.status === "planned";
        return (
          <div key={c.name} style={{ ...rowStyle, opacity: dim ? 0.6 : 1 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 550, color: "var(--text-primary)" }}>{c.name}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{c.desc}</div>
            </div>
            <span
              style={{
                flex: "none",
                fontSize: 11,
                fontWeight: 500,
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                color: b.color,
                border: `1px solid ${b.border}`,
                borderRadius: 6,
                padding: "2px 8px",
                whiteSpace: "nowrap",
              }}
            >
              {b.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const meta = {
  title: "Components/Roadmap",
  component: RoadmapView,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The component roadmap — built (Button, Input) and planned (Icon Button, Textarea, Label, Checkbox, Radio Group, Switch, Select, Card, Badge, Separator). Mirrors the registry docs sidebar.",
      },
    },
  },
} satisfies Meta<typeof RoadmapView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
