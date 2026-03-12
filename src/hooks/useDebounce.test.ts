import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebounce } from "./useDebounce";

describe("useDebounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("delays value updates by 300ms", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      {
        initialProps: { value: "pi" }
      }
    );

    expect(result.current).toBe("pi");

    rerender({ value: "pikachu" });
    expect(result.current).toBe("pi");

    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(result.current).toBe("pi");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe("pikachu");
  });
});
