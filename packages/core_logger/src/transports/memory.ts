import { LogTransport } from "../Logger";
import { LogLevel } from "../LogLevel";

export class MemoryTransport implements LogTransport {
    private logs: unknown[] = [];

    constructor(public minLevel: LogLevel) {}

    log(level: LogLevel, message: string, meta?: unknown): void {
        this.logs.push({
            timestamp: Date.now(),
            level,
            message,
            meta
        });
    }

    getLogs() {
        return this.logs;
    }
}
