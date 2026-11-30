import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QuantityStepper } from './QuantityStepper';

describe('QuantityStepper', () => {
  afterEach(cleanup);

  it('clamps changes to the min and max and disables buttons at the bounds', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <QuantityStepper value={1} min={1} max={3} onChange={onChange} />
    );

    expect(screen.getByRole('spinbutton')).toHaveAttribute('aria-valuemin', '1');
    expect(screen.getByRole('spinbutton')).toHaveAttribute('aria-valuemax', '3');
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(onChange).toHaveBeenLastCalledWith(2);

    rerender(<QuantityStepper value={3} min={1} max={3} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('supports arrow keys and respects the disabled state', () => {
    const onChange = vi.fn();
    const { rerender } = render(<QuantityStepper value={2} max={5} onChange={onChange} />);

    fireEvent.keyDown(screen.getByRole('spinbutton'), { key: 'ArrowUp' });
    expect(onChange).toHaveBeenLastCalledWith(3);

    rerender(<QuantityStepper value={2} max={5} disabled onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole('spinbutton'), { key: 'ArrowDown' });
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
