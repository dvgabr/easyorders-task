import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useCartDrawer } from './useCartDrawer';

function Drawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const closeButtonRef = useCartDrawer(isOpen, onClose);
  return <button ref={closeButtonRef}>Close</button>;
}

describe('useCartDrawer', () => {
  afterEach(() => {
    cleanup();
    document.body.style.overflow = '';
  });

  it('locks scroll, moves focus into the drawer and restores focus on close', () => {
    const outside = document.createElement('button');
    document.body.appendChild(outside);
    outside.focus();

    const onClose = vi.fn();
    const { unmount } = render(<Drawer isOpen onClose={onClose} />);

    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();

    unmount();

    expect(document.body.style.overflow).toBe('');
    expect(outside).toHaveFocus();

    outside.remove();
  });
});
