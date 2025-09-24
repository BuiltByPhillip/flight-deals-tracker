import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter Hook', () => {
  it('should respect maximum value limit', () => {
    const { result } = renderHook(() => useCounter(0, 0, undefined, undefined, 5));

    // Initial value should be 0
    expect(result.current.count).toBe(0);

    // Should increment normally up to the max
    act(() => {
      result.current.increment(); // 1
    });
    expect(result.current.count).toBe(1);

    act(() => {
      result.current.increment(); // 2
    });
    expect(result.current.count).toBe(2);

    act(() => {
      result.current.increment(); // 3
    });
    expect(result.current.count).toBe(3);

    act(() => {
      result.current.increment(); // 4
    });
    expect(result.current.count).toBe(4);

    act(() => {
      result.current.increment(); // 5
    });
    expect(result.current.count).toBe(5);

    // Should not increment beyond maximum
    act(() => {
      result.current.increment(); // Should stay at 5
    });
    expect(result.current.count).toBe(5);

    // Should still be able to decrement
    act(() => {
      result.current.decrement(); // 4
    });
    expect(result.current.count).toBe(4);
  });

  it('should work without maximum value (unlimited)', () => {
    const { result } = renderHook(() => useCounter(0, 0));

    // Should increment beyond what would be the layover limit
    for (let i = 0; i < 10; i++) {
      act(() => {
        result.current.increment();
      });
    }
    expect(result.current.count).toBe(10);
  });

  it('should respect minimum value with maximum value', () => {
    const { result } = renderHook(() => useCounter(2, 2, undefined, undefined, 5));

    expect(result.current.count).toBe(2);

    // Should not decrement below minimum
    act(() => {
      result.current.decrement();
    });
    expect(result.current.count).toBe(2);

    // Should still increment up to maximum
    act(() => {
      result.current.increment(); // 3
    });
    act(() => {
      result.current.increment(); // 4
    });
    act(() => {
      result.current.increment(); // 5
    });
    expect(result.current.count).toBe(5);

    // Should not increment beyond maximum
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(5);
  });
});