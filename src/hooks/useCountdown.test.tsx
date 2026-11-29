import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useCountdown } from './useCountdown';

describe('useCountdown', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down and stops when the target is reached', () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);

    const { result } = renderHook(() => useCountdown(3_000));

    expect(result.current).toEqual({ minutes: 0, seconds: 3, isFinished: false });

    act(() => vi.advanceTimersByTime(1_000));
    expect(result.current.seconds).toBe(2);

    act(() => vi.advanceTimersByTime(2_000));
    expect(result.current).toEqual({ minutes: 0, seconds: 0, isFinished: true });
    expect(vi.getTimerCount()).toBe(0);
  });
});
