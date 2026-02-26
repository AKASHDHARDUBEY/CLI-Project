import { Command as CommanderCommand } from "commander";
import * as fs from "fs";
import * as path from "path";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class FileInfoCommand extends Command {
    constructor() {
        super("fileinfo", "Display detailed information about a file");
    }

    private formatBytes(bytes: number): string {
        if (bytes === 0) return "0 Bytes";
        const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return parseFloat((bytes / Math.pow(1024, i)).toFixed(2)) + " " + sizes[i];
    }

    private getPermissions(mode: number): string {
        const perms = ["---", "--x", "-w-", "-wx", "r--", "r-x", "rw-", "rwx"];
        const owner = perms[(mode >> 6) & 7];
        const group = perms[(mode >> 3) & 7];
        const others = perms[mode & 7];
        return `${owner} ${group} ${others}`;
    }

    register(program: CommanderCommand): void {
        program
            .command("fileinfo <filepath>")
            .description(this.description)
            .action((filepath: string) => {
                try {
                    Validator.isNonEmpty(filepath, "File path");
                    const resolvedPath = path.resolve(filepath);

                    if (!fs.existsSync(resolvedPath)) {
                        console.log(Formatter.error(`File not found: ${resolvedPath}`));
                        return;
                    }

                    const stats = fs.statSync(resolvedPath);
                    const ext = path.extname(resolvedPath) || "none";

                    console.log(Formatter.header("📄 FILE INFORMATION"));
                    console.log(
                        Formatter.list([
                            { key: "Name", value: path.basename(resolvedPath) },
                            { key: "Path", value: resolvedPath },
                            { key: "Extension", value: ext },
                            { key: "Size", value: this.formatBytes(stats.size) },
                            { key: "Type", value: stats.isDirectory() ? "Directory" : "File" },
                            { key: "Permissions", value: this.getPermissions(stats.mode) },
                            { key: "Created", value: stats.birthtime.toLocaleString() },
                            { key: "Modified", value: stats.mtime.toLocaleString() },
                            { key: "Accessed", value: stats.atime.toLocaleString() },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
