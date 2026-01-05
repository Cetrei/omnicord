import { LogLevel, LogLevelPriority } from "./LogLevel";

export interface LogTransport {
    minLevel: LogLevel;
    log(level: LogLevel, message: string, meta?: unknown): void;
}

export class Logger {
    constructor(
        private serviceName: string,
        private transports: LogTransport[]
    ) {}

    private write(level: LogLevel, message: string, meta?: unknown): void {
        for (const transport of this.transports) {
            if (LogLevelPriority[level] >= LogLevelPriority[transport.minLevel]) {
                transport.log(level, `[${this.serviceName}] ${message}`, meta);
            }
        }
    }

    debug(msg: string, meta?: unknown) {
        this.write("debug", msg, meta);
    }

    info(msg: string, meta?: unknown) {
        this.write("info", msg, meta);
    }

    warn(msg: string, meta?: unknown) {
        this.write("warn", msg, meta);
    }

    error(msg: string, meta?: unknown) {
        this.write("error", msg, meta);
    }
}
