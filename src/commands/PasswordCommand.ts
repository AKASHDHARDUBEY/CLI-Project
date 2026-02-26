import { Command as Cmd } from "commander";
import * as crypto from "crypto";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import chalk from "chalk";

export class PasswordCommand extends Command {
    constructor() {
        super("password", "Generate a strong random password");
    }

    private make(len: number, symbols: boolean): string {
        let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        if (symbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

        let pw = "";
        let bytes = crypto.randomBytes(len);
        for (let i = 0; i < len; i++) {
            pw += chars[bytes[i] % chars.length];
        }
        return pw;
    }

    // figure out how strong the password is
    private strength(len: number, sym: boolean) {
        let score = len + (sym ? 10 : 0);
        if (score >= 26) return { label: "🛡️  Very Strong", color: chalk.green.bold };
        if (score >= 20) return { label: "💪 Strong", color: chalk.green };
        if (score >= 14) return { label: "👍 Good", color: chalk.yellow };
        return { label: "⚠️  Weak", color: chalk.red };
    }

    register(program: Cmd) {
        program
            .command("password")
            .description(this.desc)
            .option("-l, --length <n>", "password length", "16")
            .option("--no-symbols", "skip special characters")
            .option("-c, --count <n>", "how many to generate", "1")
            .action((opts: any) => {
                let len = Math.max(4, Math.min(128, parseInt(opts.length) || 16));
                let count = Math.max(1, Math.min(10, parseInt(opts.count) || 1));
                let sym = opts.symbols !== false;
                let str = this.strength(len, sym);

                console.log(Formatter.header("🔐 PASSWORD GENERATOR"));
                for (let i = 0; i < count; i++) {
                    console.log(`  ${chalk.gray(i + 1 + ".")} ${chalk.bold.white(this.make(len, sym))}`);
                }
                console.log();
                console.log(Formatter.keyVal([
                    { k: "Length", v: String(len) },
                    { k: "Symbols", v: sym ? "Yes" : "No" },
                    { k: "Strength", v: str.color(str.label) },
                ]));
                console.log(Formatter.line());
            });
    }
}
