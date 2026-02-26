import { Command as CommanderCommand } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";

interface JokeResponse {
    type: "single" | "twopart";
    joke?: string;
    setup?: string;
    delivery?: string;
    category: string;
}

export class JokeCommand extends Command {
    private api: APIClient;

    constructor() {
        super("joke", "Get a random programming joke to brighten your day");
        this.api = new APIClient("https://v2.jokeapi.dev");
    }

    register(program: CommanderCommand): void {
        program
            .command("joke")
            .description(this.description)
            .option(
                "-c, --category <cat>",
                "Joke category (Programming, Misc, Pun, Dark)",
                "Programming"
            )
            .action(async (options: { category: string }) => {
                try {
                    const spinner = ora("Fetching a joke...").start();
                    const data = await this.api.get<JokeResponse>(
                        `/joke/${options.category}?safe-mode`
                    );
                    spinner.stop();

                    console.log(Formatter.header(`😂 JOKE — ${data.category}`));
                    console.log();

                    if (data.type === "single") {
                        console.log(Formatter.highlight(`  ${data.joke}`));
                    } else {
                        console.log(Formatter.info(`  ${data.setup}`));
                        console.log();
                        console.log(Formatter.success(`  ${data.delivery}`));
                    }
                    console.log();
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
