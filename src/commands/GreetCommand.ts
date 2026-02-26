import { Command as Cmd } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class GreetCommand extends Command {
    constructor() {
        super("greet", "Say hello to someone based on time of day");
    }

    register(program: Cmd) {
        program
            .command("greet <name>")
            .description(this.desc)
            .option("-s, --shout", "SHOUT the greeting")
            .action((name: string, opts: any) => {
                try {
                    let who = Validator.notEmpty(name, "Name");
                    let hour = new Date().getHours();

                    // figure out what time of day it is
                    let greeting = "Hello";
                    let emoji = "👋";
                    if (hour < 12) { greeting = "Good morning"; emoji = "🌅"; }
                    else if (hour < 17) { greeting = "Good afternoon"; emoji = "☀️"; }
                    else if (hour < 21) { greeting = "Good evening"; emoji = "🌆"; }
                    else { greeting = "Good night"; emoji = "🌙"; }

                    let msg = `${emoji} ${greeting}, ${who}! Welcome to DevTool CLI.`;
                    if (opts.shout) msg = msg.toUpperCase();

                    console.log(Formatter.banner("GREETING"));
                    console.log(Formatter.ok(msg));
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
