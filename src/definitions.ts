export interface CapacitorKiwiPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
