import { ConfigProvider } from "../ConfigService";

export class EnvProvider implements ConfigProvider {
    name = "env";
    get(key: string): string | undefined {
        return process.env[key];
    }
}