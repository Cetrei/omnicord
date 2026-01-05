import { LogTransport } from "../Logger";
import { LogLevel } from "../LogLevel";

export class ConsoleTransport implements LogTransport {
    constructor(public minLevel: LogLevel) {}

    log(level: LogLevel, message: string, meta?: unknown): void {
        const payload = meta ? `${message} ${JSON.stringify(meta)}` : message;

        if (level === "error") {
            console.error(payload);
        } else if (level === "warn") {
            console.warn(payload);
        } else {
            console.log(payload);
        }
    }
}
