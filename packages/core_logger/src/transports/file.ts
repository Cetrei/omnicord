import { mkdirSync, existsSync, appendFileSync } from "fs";
import PATH from "path";
import { LogTransport } from "../Logger";
import { LogLevel } from "../LogLevel";

export class FileTransport implements LogTransport {
    private filePath: string;

    constructor(public minLevel: LogLevel, logDir: string, fileName: string) {
        if (!existsSync(logDir)) {
            mkdirSync(logDir, { recursive: true });
        }

        this.filePath = PATH.join(logDir, fileName);
    }

    log(level: LogLevel, message: string, meta?: unknown): void {
        const line = JSON.stringify({
            timestamp: new Date().toISOString(),
            level,
            message,
            meta
        });

        appendFileSync(this.filePath, line + "\n", {encoding: "utf-8"});
    }
}
