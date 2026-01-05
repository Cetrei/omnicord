import { ConfigProvider } from "../ConfigService";

export class MemoryProvider implements ConfigProvider {
    name = "memory";
    private data = new Map<string, string>();

    get(key: string): string | undefined {
        return this.data.get(key);
    }

    set(key: string, value: string): void {
        this.data.set(key, value);
    }
}
