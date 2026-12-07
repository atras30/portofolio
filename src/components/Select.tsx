"use client";

import * as RadixSelect from "@radix-ui/react-select";

type Props = {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly string[];
};

// Styled dropdown (Radix Select). Option text doubles as the value, so the trigger can show it on the server too.
export function Select({ id, value, onValueChange, options }: Props) {
  return (
    <RadixSelect.Root value={value} onValueChange={onValueChange}>
      <RadixSelect.Trigger id={id} className="select-trigger">
        <RadixSelect.Value>{value}</RadixSelect.Value>
        <RadixSelect.Icon asChild>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        {/* data-lenis-prevent lets the list scroll natively instead of through Lenis */}
        <RadixSelect.Content className="select-content" position="popper" sideOffset={8} collisionPadding={12} data-lenis-prevent>
          <RadixSelect.Viewport className="select-viewport">
            {options.map((option) => (
              <RadixSelect.Item key={option} value={option} className="select-item">
                <RadixSelect.ItemText>{option}</RadixSelect.ItemText>
                <RadixSelect.ItemIndicator className="select-check">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </RadixSelect.ItemIndicator>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
