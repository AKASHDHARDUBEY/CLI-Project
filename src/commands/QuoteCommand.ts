import { Command as Cmd } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";

export class QuoteCommand extends Command {
    private api: APIClient;

    constructor() {
        super("quote", "Get a random inspirational quote");
        this.api = new APIClient("https://zenquotes.io");
    }

    register(program: Cmd) {
        program
            .command("quote")
            .description(this.desc)
            .action(async () => {
                try {
                    let spin = ora("Getting you a quote...").start();
                    let data = await this.api.get<any[]>("/api/random");
                    spin.stop();

                    if (data && data.length > 0) {
                        let q = data[0];
                        console.log(Formatter.header("💬 QUOTE"));
                        console.log();
                        console.log(Formatter.bold(`  "${q.q}"`));
                        console.log();
                        console.log(Formatter.info(`— ${q.a}`));
                        console.log(Formatter.line());
                    } else {
                        console.log(Formatter.warn("Couldn't get a quote, try again"));
                    }
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
