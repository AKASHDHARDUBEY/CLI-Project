import { Command as CommanderCommand } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";

export class QuoteCommand extends Command {
    private api: APIClient;

    constructor() {
        super("quote", "Display a random inspirational quote");
        this.api = new APIClient("https://zenquotes.io");
    }

    register(program: CommanderCommand): void {
        program
            .command("quote")
            .description(this.description)
            .action(async () => {
                try {
                    const spinner = ora("Fetching an inspirational quote...").start();
                    const data = await this.api.get<any[]>("/api/random");
                    spinner.stop();

                    if (data && data.length > 0) {
                        const quote = data[0];
                        console.log(Formatter.header("💬 QUOTE OF THE DAY"));
                        console.log();
                        console.log(Formatter.highlight(`  "${quote.q}"`));
                        console.log();
                        console.log(Formatter.info(`— ${quote.a}`));
                        console.log(Formatter.divider());
                    } else {
                        console.log(Formatter.warning("Could not fetch a quote. Try again!"));
                    }
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
