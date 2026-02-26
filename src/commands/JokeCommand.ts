import { Command as Cmd } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";

export class JokeCommand extends Command {
    private api: APIClient;

    constructor() {
        super("joke", "Get a random joke to cheer you up");
        this.api = new APIClient("https://v2.jokeapi.dev");
    }

    register(program: Cmd) {
        program
            .command("joke")
            .description(this.desc)
            .option("-c, --category <cat>", "joke category (Programming, Misc, Pun)", "Programming")
            .action(async (opts: any) => {
                try {
                    let spin = ora("Finding a joke...").start();
                    let data: any = await this.api.get(`/joke/${opts.category}?safe-mode`);
                    spin.stop();

                    console.log(Formatter.header(`😂 JOKE — ${data.category}`));
                    console.log();

                    // some jokes are one-liners, some have setup + delivery
                    if (data.type === "single") {
                        console.log(Formatter.bold(`  ${data.joke}`));
                    } else {
                        console.log(Formatter.info(`  ${data.setup}`));
                        console.log();
                        console.log(Formatter.ok(`  ${data.delivery}`));
                    }
                    console.log();
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
