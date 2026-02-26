import { Command as Cmd } from "commander";

// base class that every command will extend
export abstract class Command {
    name: string;
    desc: string;

    constructor(name: string, desc: string) {
        this.name = name;
        this.desc = desc;
    }

    // each command has to implement this to hook into commander
    abstract register(program: Cmd): void;
}
