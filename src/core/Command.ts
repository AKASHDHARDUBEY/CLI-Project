import { Command as CommanderCommand } from "commander";

export abstract class Command {
    public readonly name: string;
    public readonly description: string;

    constructor(name: string, description: string) {
        this.name = name;
        this.description = description;
    }

    abstract register(program: CommanderCommand): void;
}
