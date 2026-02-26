import { Command as Cmd } from "commander";
import * as os from "os";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";

export class SysInfoCommand extends Command {
    constructor() {
        super("sysinfo", "Show your system info");
    }

    private uptime(secs: number): string {
        let d = Math.floor(secs / 86400);
        let h = Math.floor((secs % 86400) / 3600);
        let m = Math.floor((secs % 3600) / 60);
        let parts: string[] = [];
        if (d > 0) parts.push(d + "d");
        if (h > 0) parts.push(h + "h");
        parts.push(m + "m");
        return parts.join(" ");
    }

    private toGB(bytes: number): string {
        return (bytes / 1073741824).toFixed(2) + " GB";
    }

    register(program: Cmd) {
        program
            .command("sysinfo")
            .description(this.desc)
            .action(() => {
                let cpus = os.cpus();
                let total = os.totalmem();
                let free = os.freemem();
                let used = total - free;

                console.log(Formatter.header("💻 SYSTEM INFO"));
                console.log(Formatter.keyVal([
                    { k: "OS", v: `${os.type()} ${os.release()}` },
                    { k: "Platform", v: os.platform() },
                    { k: "Arch", v: os.arch() },
                    { k: "Hostname", v: os.hostname() },
                    { k: "CPU", v: cpus[0]?.model || "Unknown" },
                    { k: "Cores", v: String(cpus.length) },
                    { k: "Total RAM", v: this.toGB(total) },
                    { k: "Used RAM", v: `${this.toGB(used)} (${((used / total) * 100).toFixed(1)}%)` },
                    { k: "Free RAM", v: this.toGB(free) },
                    { k: "Uptime", v: this.uptime(os.uptime()) },
                    { k: "Home", v: os.homedir() },
                    { k: "Node", v: process.version },
                ]));
                console.log(Formatter.line());
            });
    }
}
