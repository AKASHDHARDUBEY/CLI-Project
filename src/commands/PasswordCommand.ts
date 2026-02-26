import { Command as CommanderCommand } from "commander";
import * as crypto from "crypto";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import chalk from "chalk";

export class PasswordCommand extends Command {
    constructor() {
        super("password", "Generate a secure random password");
    }

    private generate(length: number, includeSymbols: boolean): string {
        const lowercase = "abcdefghijklmnopqrstuvwxyz";
        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const digits = "0123456789";
        const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

        let charset = lowercase + uppercase + digits;
        if (includeSymbols) charset += symbols;

        let password = "";
        const randomBytes = crypto.randomBytes(length);
        for (let i = 0; i < length; i++) {
            password += charset[randomBytes[i] % charset.length];
        }
        return password;
    }

    private getStrength(
        length: number,
        hasSymbols: boolean
    ): { label: string; color: (s: string) => string } {
        const score = length + (hasSymbols ? 10 : 0);
        if (score >= 26)
            return { label: "🛡️  Very Strong", color: chalk.green.bold };
        if (score >= 20)
            return { label: "💪 Strong", color: chalk.green };
        if (score >= 14)
            return { label: "👍 Good", color: chalk.yellow };
        return { label: "⚠️  Weak", color: chalk.red };
    }

    register(program: CommanderCommand): void {
        program
            .command("password")
            .description(this.description)
            .option("-l, --length <number>", "Password length", "16")
            .option("--no-symbols", "Exclude special symbols")
            .option("-c, --count <number>", "Number of passwords to generate", "1")
            .action(
                (options: { length: string; symbols: boolean; count: string }) => {
                    try {
                        const length = Math.max(4, Math.min(128, parseInt(options.length) || 16));
                        const count = Math.max(1, Math.min(10, parseInt(options.count) || 1));
                        const includeSymbols = options.symbols !== false;
                        const strength = this.getStrength(length, includeSymbols);

                        console.log(Formatter.header("🔐 PASSWORD GENERATOR"));
                        for (let i = 0; i < count; i++) {
                            const pw = this.generate(length, includeSymbols);
                            console.log(`  ${chalk.gray(`${i + 1}.`)} ${chalk.bold.white(pw)}`);
                        }
                        console.log();
                        console.log(
                            Formatter.list([
                                { key: "Length", value: String(length) },
                                { key: "Symbols", value: includeSymbols ? "Yes" : "No" },
                                { key: "Strength", value: strength.color(strength.label) },
                            ])
                        );
                        console.log(Formatter.divider());
                    } catch (err: any) {
                        console.log(Formatter.error(err.message));
                    }
                }
            );
    }
}
