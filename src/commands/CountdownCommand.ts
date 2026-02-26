import { Command as CommanderCommand } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";
import chalk from "chalk";

export class CountdownCommand extends Command {
    constructor() {
        super("countdown", "Start an animated countdown timer");
    }

    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    register(program: CommanderCommand): void {
        program
            .command("countdown <seconds>")
            .description(this.description)
            .option("-m, --message <msg>", "Message to display when done", "⏰ Time's up!")
            .action(async (seconds: string, options: { message: string }) => {
                try {
                    const secs = Validator.isPositiveNumber(seconds, "Seconds");
                    const total = Math.floor(secs);

                    console.log(Formatter.header("⏱️  COUNTDOWN"));
                    console.log();

                    for (let i = total; i > 0; i--) {
                        const bar = "█".repeat(i) + "░".repeat(total - i);
                        const pct = (((total - i) / total) * 100).toFixed(0);
                        process.stdout.write(
                            `\r  ${chalk.bold.cyan(String(i).padStart(3))}s remaining  ${chalk.yellow(bar)}  ${chalk.gray(pct + "%")}`
                        );
                        await this.sleep(1000);
                    }

                    process.stdout.write("\r" + " ".repeat(80) + "\r");
                    console.log(Formatter.success(options.message));
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
