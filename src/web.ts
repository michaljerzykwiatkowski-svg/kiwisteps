import { WebPlugin } from '@capacitor/core';

import type { CapacitorKiwiPlugin } from './definitions';

export class CapacitorKiwiWeb extends WebPlugin implements CapacitorKiwiPlugin {
  async echo(options: { value: string }): Promise<{ value: string }> {
    console.log('ECHO', options);
    return options;
  }
}
