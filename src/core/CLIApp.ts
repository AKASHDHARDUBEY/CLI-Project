import { Command as Cmd } from "commander";
import { Command } from "./Command";

// this class sets up the whole CLI app and registers all commands
export class CLIApp {
    private program: Cmd;
    private cmds: Command[] = [];

    constructor() {
        this.program = new Cmd();
        this.program
            .name("devtool")
            .description("A handy developer CLI tool built with TypeScript")
            .version("1.0.0", "-v, --version", "show current version");
    }

    // register one command
    add(cmd: Command) {
        this.cmds.push(cmd);
        cmd.register(this.program);
    }

    // register a bunch of commands at once
    addAll(commands: Command[]) {
        commands.forEach((c) => this.add(c));
    }

    // kick off the CLI
    run() {
        this.program.parse(process.argv);
    }
}
