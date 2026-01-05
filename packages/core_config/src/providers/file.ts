import { existsSync, readFileSync} from "fs";
import PATH from "path";
import { ConfigProvider } from "../ConfigService";

export class FileProvider implements ConfigProvider {
    name = "file";
    private data: Record<string, string>;

    constructor(filePath: string) {
        const absolutePath = PATH.resolve(filePath);
        this.data = existsSync(absolutePath)
        ? JSON.parse(readFileSync(absolutePath, "utf-8"))
        : {};
    }

    get(key: string): string | undefined {
        return this.data[key];
    }

    set(key: string, value: string): void {
        this.data[key] = value;
    }
}
