import axe from 'axe-core';

/** Runs axe on a rendered container. Color contrast is checked on tokens instead (jsdom has no layout/CSS). */
export const axeViolations = async (container: Element) => {
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  return results.violations.map((v) => `${v.id}: ${v.help}`);
};
