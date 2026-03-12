import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  // Phase 4: debounce user input before filtering.
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [delay, value]);

  return debouncedValue;
}
