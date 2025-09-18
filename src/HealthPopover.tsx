// HealthPopover.tsx
import * as Popover from "@radix-ui/react-popover";
import { useState } from "react";
import { Health } from "./types/types";

type HealthPopoverProps = {
  selectedHealth: Record<string, boolean>;
  onChange: (status: Health) => void;
};

export default function HealthPopover({ selectedHealth, onChange }: HealthPopoverProps) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          style={{
            marginLeft: "5px",
            border: "1px solid #ccc",
            padding: "2px 6px",
            borderRadius: "4px",
            cursor: "pointer",
            background: "white",
          }}
        >
          ⚙
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          side="bottom"
          align="start"
          style={{
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
          }}
        >
          {(["Healthy", "Injured", "Critical"] as Health[]).map((status: Health) => (
            <label key={status} style={{ display: "block", marginBottom: "6px" }}>
              <input
                type="checkbox"
                checked={selectedHealth[status]}
                onChange={() => onChange(status)}
              />{" "}
              {status}
            </label>
          ))}
          <Popover.Arrow width={15} height={8} fill="white" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
