import { Command as Cmd } from "commander";
import * as fs from "fs";
import * as path from "path";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";
import chalk from "chalk";

// what a single todo looks like in our json file
interface Todo {
    id: number;
    text: string;
    done: boolean;
    created: string;
}

export class TodoCommand extends Command {
    private file: string;

    constructor() {
        super("todo", "Manage your todo list (add, list, done, remove)");
        // store todos in home directory so they persist
        let home = process.env.HOME || process.env.USERPROFILE || ".";
        this.file = path.join(home, ".devtool-todos.json");
    }

    private load(): Todo[] {
        if (!fs.existsSync(this.file)) return [];
        return JSON.parse(fs.readFileSync(this.file, "utf-8"));
    }

    private save(todos: Todo[]) {
        fs.writeFileSync(this.file, JSON.stringify(todos, null, 2));
    }

    register(program: Cmd) {
        let cmd = program.command("todo").description(this.desc);

        // add a new todo
        cmd.command("add <task>")
            .description("add a new todo")
            .action((task: string) => {
                try {
                    let text = Validator.notEmpty(task, "Task");
                    let todos = this.load();
                    let id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
                    todos.push({ id, text, done: false, created: new Date().toISOString() });
                    this.save(todos);
                    console.log(Formatter.ok(`Added todo #${id}: "${text}"`));
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });

        // list all todos
        cmd.command("list")
            .description("show all todos")
            .option("-a, --all", "include completed ones too")
            .action((opts: any) => {
                let todos = this.load();
                if (todos.length === 0) {
                    console.log(Formatter.info("No todos yet! Use 'devtool todo add <task>' to start."));
                    return;
                }

                let show = opts.all ? todos : todos.filter(t => !t.done);
                console.log(Formatter.header("📋 TODO LIST"));
                for (let t of show) {
                    let icon = t.done ? chalk.green.bold("✔") : chalk.yellow.bold("○");
                    let txt = t.done ? chalk.strikethrough.gray(t.text) : chalk.white(t.text);
                    console.log(`  ${icon} ${chalk.gray("#" + t.id)} ${txt}`);
                }
                console.log(Formatter.line());
                let pending = todos.filter(t => !t.done).length;
                let completed = todos.filter(t => t.done).length;
                console.log(Formatter.info(`${pending} pending, ${completed} done`));
            });

        // mark a todo as done
        cmd.command("done <id>")
            .description("mark a todo as finished")
            .action((id: string) => {
                try {
                    let numId = Validator.positiveNum(id, "Todo ID");
                    let todos = this.load();
                    let todo = todos.find(t => t.id === numId);
                    if (!todo) { console.log(Formatter.err(`Todo #${numId} not found`)); return; }
                    todo.done = true;
                    this.save(todos);
                    console.log(Formatter.ok(`Done! #${numId}: "${todo.text}"`));
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });

        // remove a todo entirely
        cmd.command("remove <id>")
            .description("delete a todo")
            .action((id: string) => {
                try {
                    let numId = Validator.positiveNum(id, "Todo ID");
                    let todos = this.load();
                    let idx = todos.findIndex(t => t.id === numId);
                    if (idx === -1) { console.log(Formatter.err(`Todo #${numId} not found`)); return; }
                    let removed = todos.splice(idx, 1)[0];
                    this.save(todos);
                    console.log(Formatter.ok(`Removed #${numId}: "${removed.text}"`));
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
