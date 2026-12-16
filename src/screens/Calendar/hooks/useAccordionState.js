import { useEffect, useState } from 'react';

// Tracks user toggles only. Each caller supplies the default for a key, so
// "open by default" rules can depend on data that loads later. Toggles reset
// whenever resetKey changes (view or date range changes).
export const useAccordionState = (resetKey) => {
  const [overrides, setOverrides] = useState({});

  useEffect(() => {
    setOverrides({});
  }, [resetKey]);

  const isOpen = (key, defaultOpen) => overrides[key] ?? defaultOpen;

  const toggle = (key, defaultOpen) =>
    setOverrides((prev) => ({
      ...prev,
      [key]: !(prev[key] ?? defaultOpen),
    }));

  return { isOpen, toggle };
};
