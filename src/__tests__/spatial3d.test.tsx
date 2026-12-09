import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Tilt3DCard } from '../components/three/Tilt3DCard';
import { SceneBoundary } from '../components/three/SceneBoundary';
import { DSA_MODULES } from '../utils/dsaAlgorithms';

describe('AlgoVerse 8D-Inspired 3D Experience', () => {
  it('contains all 14 required DSA visualization modules with valid steps', () => {
    expect(DSA_MODULES.length).toBe(14);
    for (const mod of DSA_MODULES) {
      expect(mod.steps.length).toBeGreaterThan(0);
      expect(mod.pseudocode.length).toBeGreaterThan(0);
    }

    const sorting = DSA_MODULES.find((m) => m.id === 'sorting')!;
    const lastValues = sorting.steps[sorting.steps.length - 1].nodes.map((n) => n.value!);
    expect(lastValues).toEqual([12, 18, 30, 42, 64, 75]);

    const bs = DSA_MODULES.find((m) => m.id === 'searching')!;
    expect(bs.steps[bs.steps.length - 1].operation).toContain('mid=4');
  });

  it('renders Tilt3DCard content clearly', () => {
    render(
      <Tilt3DCard>
        <span>Spatial Card Content</span>
      </Tilt3DCard>
    );
    expect(screen.getByText('Spatial Card Content')).toBeDefined();
  });

  it('renders SceneBoundary fallback gracefully if a child throws', () => {
    const Broken = () => {
      throw new Error('WebGL unavailable');
    };
    render(
      <SceneBoundary fallback={<span>Fallback Ready</span>}>
        <Broken />
      </SceneBoundary>
    );
    expect(screen.getByText('Fallback Ready')).toBeDefined();
  });
});
