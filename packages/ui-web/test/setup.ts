import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => cleanup());

// axe-core probes canvas for icon-font detection; jsdom has no canvas.
HTMLCanvasElement.prototype.getContext = (() => null) as never;
