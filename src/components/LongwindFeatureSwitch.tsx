"use client";

import { useState, type ReactNode } from "react";
import styles from "./longwind-2026.module.css";

export function LongwindFeatureSwitch({ id, label, panels }: {
  id: string;
  label: string;
  panels: readonly { label: string; content: ReactNode }[];
}) {
  const [selected, setSelected] = useState(0);

  return <>
    <div className={styles.options} role="group" aria-label={label}>
      {panels.map((panel, index) => <button key={panel.label} type="button" aria-pressed={selected === index}
        aria-controls={`${id}-panel-${index}`} onClick={() => setSelected(index)}>{panel.label}</button>)}
    </div>
    <div aria-live="polite">
      {panels.map((panel, index) => <div key={panel.label} id={`${id}-panel-${index}`} hidden={selected !== index}>
        {panel.content}
      </div>)}
    </div>
  </>;
}
