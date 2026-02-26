import { Command as Cmd } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";
import chalk from "chalk";

export class CountdownCommand extends Command {
    constructor() {
        super("countdown", "Run an animated countdown timer");
    }

    private wait(ms: number) {
        return new Promise(r => setTimeout(r, ms));
    }

    register(program: Cmd) {
        program
            .command("countdown <seconds>")
            .description(this.desc)
            .option("-m, --message <msg>", "message to show when done", "⏰ Time's up!")
            .action(async (seconds: string, opts: any) => {
                try {
                    let total = Math.floor(Validator.positiveNum(seconds, "Seconds"));

                    console.log(Formatter.header("⏱️  COUNTDOWN"));
                    console.log();

                    for (let i = total; i > 0; i--) {
                        let bar = "█".repeat(i) + "░".repeat(total - i);
                        let pct = (((total - i) / total) * 100).toFixed(0);
                        process.stdout.write(
                            `\r  ${chalk.bold.cyan(String(i).padStart(3))}s left  ${chalk.yellow(bar)}  ${chalk.gray(pct + "%")}`
                        );
                        await this.wait(1000);
                    }

                    // clear the line and show done message
                    process.stdout.write("\r" + " ".repeat(80) + "\r");
                    console.log(Formatter.ok(opts.message));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
