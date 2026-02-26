import { Command as CommanderCommand } from "commander";
import { Command } from "./Command";

export class CLIApp {
    private program: CommanderCommand;
    private commands: Command[];

    constructor() {
        this.program = new CommanderCommand();
        this.commands = [];

        this.program
            .name("devtool")
            .description("⚡ A feature-rich developer CLI tool built with TypeScript & OOP")
            .version("1.0.0", "-v, --version", "Display the current version");
    }

    registerCommand(command: Command): void {
        this.commands.push(command);
        command.register(this.program);
    }

    registerAll(commands: Command[]): void {
        for (const cmd of commands) {
            this.registerCommand(cmd);
        }
    }

    run(argv: string[] = process.argv): void {
        this.program.parse(argv);
    }

    getProgram(): CommanderCommand {
        return this.program;
    }

    getRegisteredCommands(): Command[] {
        return [...this.commands];
    }
}
