import { Command as Cmd } from "commander";
import * as fs from "fs";
import * as path from "path";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class FileInfoCommand extends Command {
    constructor() {
        super("fileinfo", "Show details about a file");
    }

    // turn bytes into something readable like "2.5 MB"
    private readable(bytes: number): string {
        if (bytes === 0) return "0 Bytes";
        let units = ["Bytes", "KB", "MB", "GB"];
        let i = Math.floor(Math.log(bytes) / Math.log(1024));
        return (bytes / Math.pow(1024, i)).toFixed(2) + " " + units[i];
    }

    // turn file mode bits into rwx format
    private perms(mode: number): string {
        let p = ["---", "--x", "-w-", "-wx", "r--", "r-x", "rw-", "rwx"];
        return `${p[(mode >> 6) & 7]} ${p[(mode >> 3) & 7]} ${p[mode & 7]}`;
    }

    register(program: Cmd) {
        program
            .command("fileinfo <filepath>")
            .description(this.desc)
            .action((filepath: string) => {
                try {
                    Validator.notEmpty(filepath, "File path");
                    let full = path.resolve(filepath);

                    if (!fs.existsSync(full)) {
                        console.log(Formatter.err(`File not found: ${full}`));
                        return;
                    }

                    let s = fs.statSync(full);

                    console.log(Formatter.header("📄 FILE INFO"));
                    console.log(Formatter.keyVal([
                        { k: "Name", v: path.basename(full) },
                        { k: "Path", v: full },
                        { k: "Extension", v: path.extname(full) || "none" },
                        { k: "Size", v: this.readable(s.size) },
                        { k: "Type", v: s.isDirectory() ? "Directory" : "File" },
                        { k: "Permissions", v: this.perms(s.mode) },
                        { k: "Created", v: s.birthtime.toLocaleString() },
                        { k: "Modified", v: s.mtime.toLocaleString() },
                        { k: "Accessed", v: s.atime.toLocaleString() },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
