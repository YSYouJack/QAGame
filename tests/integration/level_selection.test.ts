import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LevelSelector } from '../../src/components/LevelSelector';
import React from 'react';

describe('LevelSelector Integration', () => {
  it('calls onSelect with correct level when enter is pressed', () => {
    const onSelect = vi.fn();
    render(<LevelSelector onSelect={onSelect} />);

    // Initial selected is Grade 1 (index 0)
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('navigates with arrow keys and selects level', () => {
    const onSelect = vi.fn();
    render(<LevelSelector onSelect={onSelect} />);

    // Press right twice to get to Grade 3
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'Enter' });
    
    expect(onSelect).toHaveBeenCalledWith(3);
  });
});
