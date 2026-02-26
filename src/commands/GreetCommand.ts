import { Command as CommanderCommand } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class GreetCommand extends Command {
    constructor() {
        super("greet", "Greet someone with a personalized, time-aware message");
    }

    register(program: CommanderCommand): void {
        program
            .command("greet <name>")
            .description(this.description)
            .option("-s, --shout", "Shout the greeting in uppercase")
            .action((name: string, options: { shout?: boolean }) => {
                try {
                    const validName = Validator.isNonEmpty(name, "Name");
                    const hour = new Date().getHours();

                    let greeting: string;
                    let emoji: string;
                    if (hour < 12) {
                        greeting = "Good morning";
                        emoji = "🌅";
                    } else if (hour < 17) {
                        greeting = "Good afternoon";
                        emoji = "☀️";
                    } else if (hour < 21) {
                        greeting = "Good evening";
                        emoji = "🌆";
                    } else {
                        greeting = "Good night";
                        emoji = "🌙";
                    }

                    let message = `${emoji} ${greeting}, ${validName}! Welcome to DevTool CLI.`;

                    if (options.shout) {
                        message = message.toUpperCase();
                    }

                    console.log(Formatter.banner("GREETING"));
                    console.log(Formatter.success(message));
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
