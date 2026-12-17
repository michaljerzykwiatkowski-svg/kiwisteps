import { registerPlugin } from '@capacitor/core';

import type { CapacitorKiwiPlugin } from './definitions';

const CapacitorKiwi = registerPlugin<CapacitorKiwiPlugin>('CapacitorKiwi', {
  web: () => import('./web').then((m) => new m.CapacitorKiwiWeb()),
});

export * from './definitions';
export { CapacitorKiwi };
