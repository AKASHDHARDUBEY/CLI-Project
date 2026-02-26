import { Command as CommanderCommand } from "commander";
import * as os from "os";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";

export class SysInfoCommand extends Command {
    constructor() {
        super("sysinfo", "Display detailed system information");
    }

    private formatUptime(seconds: number): string {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const parts: string[] = [];
        if (days > 0) parts.push(`${days}d`);
        if (hours > 0) parts.push(`${hours}h`);
        parts.push(`${mins}m`);
        return parts.join(" ");
    }

    private formatBytes(bytes: number): string {
        const gb = (bytes / 1073741824).toFixed(2);
        return `${gb} GB`;
    }

    register(program: CommanderCommand): void {
        program
            .command("sysinfo")
            .description(this.description)
            .action(() => {
                const cpus = os.cpus();
                const totalMem = os.totalmem();
                const freeMem = os.freemem();
                const usedMem = totalMem - freeMem;
                const memPercent = ((usedMem / totalMem) * 100).toFixed(1);

                console.log(Formatter.header("💻 SYSTEM INFORMATION"));
                console.log(
                    Formatter.list([
                        { key: "OS", value: `${os.type()} ${os.release()}` },
                        { key: "Platform", value: os.platform() },
                        { key: "Architecture", value: os.arch() },
                        { key: "Hostname", value: os.hostname() },
                        { key: "CPU", value: cpus[0]?.model || "Unknown" },
                        { key: "CPU Cores", value: String(cpus.length) },
                        { key: "Total Memory", value: this.formatBytes(totalMem) },
                        { key: "Used Memory", value: `${this.formatBytes(usedMem)} (${memPercent}%)` },
                        { key: "Free Memory", value: this.formatBytes(freeMem) },
                        { key: "Uptime", value: this.formatUptime(os.uptime()) },
                        { key: "Home Dir", value: os.homedir() },
                        { key: "Node Version", value: process.version },
                    ])
                );
                console.log(Formatter.divider());
            });
    }
}
