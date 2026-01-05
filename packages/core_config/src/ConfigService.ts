export interface ConfigProvider {
    readonly name: string;
    get(key: string): string | undefined;
    set?(key: string, value: unknown): void;
}

export interface RequestConfig<T, P = string> {
    provider?: P;
    parser?: (value: string) => T;
    required?: boolean;
}

export interface SetConfig<P = string> {
    provider?: P;
}

export class ConfigService {
    private providers: ConfigProvider[];

    constructor(providers: ConfigProvider[]) {
        this.providers = providers;
    }

    private assertKey(key: string) {
        if (key === "") {
            throw new Error("Config key cannot be empty");
        }
    } 

    private solveProviderName(config?: RequestConfig<any>): string | undefined {
        return (config && typeof config.provider === "string") ? config.provider : undefined;
    }

    get<T = string>(key: string, defaultValue?: string, config?: RequestConfig<T>): T {
        this.assertKey(key);

        let value: string | undefined = undefined;
        const providerName = this.solveProviderName(config);
        for (const provider of this.providers) {
            if (providerName && provider.name !== providerName) continue;
            value = provider.get(key);
            if (value !== undefined) break;
        }
        value = value ?? defaultValue;
        if (config?.required && value === undefined) {
            throw new Error(`Config value for key ${key} is required but not found`);
        }
        return config?.parser ? config.parser(value as string) : (value as T);
    }

    set(key: string, value: unknown, config?: RequestConfig<unknown>): void {
        this.assertKey(key);

        const providerName = this.solveProviderName(config);
        for (const provider of this.providers) {
            if (providerName && provider.name !== providerName) continue;
            provider.set?.(key, value);
            return;
        }
        if (config?.required) throw new Error(`No writable config provider available for key: ${key}`);
    }
}