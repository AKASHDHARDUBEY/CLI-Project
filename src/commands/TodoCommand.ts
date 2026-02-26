import { Command as CommanderCommand } from "commander";
import * as fs from "fs";
import * as path from "path";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";
import chalk from "chalk";

interface TodoItem {
    id: number;
    text: string;
    done: boolean;
    createdAt: string;
}

export class TodoCommand extends Command {
    private todoFile: string;

    constructor() {
        super("todo", "Manage your personal todo list (add, list, done, remove)");
        this.todoFile = path.join(
            process.env.HOME || process.env.USERPROFILE || ".",
            ".devtool-todos.json"
        );
    }

    private loadTodos(): TodoItem[] {
        if (!fs.existsSync(this.todoFile)) return [];
        const raw = fs.readFileSync(this.todoFile, "utf-8");
        return JSON.parse(raw);
    }

    private saveTodos(todos: TodoItem[]): void {
        fs.writeFileSync(this.todoFile, JSON.stringify(todos, null, 2), "utf-8");
    }

    register(program: CommanderCommand): void {
        const cmd = program
            .command("todo")
            .description(this.description);

        cmd
            .command("add <task>")
            .description("Add a new todo item")
            .action((task: string) => {
                try {
                    const validTask = Validator.isNonEmpty(task, "Todo task");
                    const todos = this.loadTodos();
                    const newId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
                    const newTodo: TodoItem = {
                        id: newId,
                        text: validTask,
                        done: false,
                        createdAt: new Date().toISOString(),
                    };
                    todos.push(newTodo);
                    this.saveTodos(todos);
                    console.log(Formatter.success(`Added todo #${newId}: "${validTask}"`));
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });

        cmd
            .command("list")
            .description("List all todo items")
            .option("-a, --all", "Show completed items too")
            .action((options: { all?: boolean }) => {
                const todos = this.loadTodos();
                if (todos.length === 0) {
                    console.log(Formatter.info("No todos yet! Use 'devtool todo add <task>' to create one."));
                    return;
                }

                const filtered = options.all ? todos : todos.filter((t) => !t.done);
                console.log(Formatter.header("📋 TODO LIST"));
                for (const todo of filtered) {
                    const status = todo.done
                        ? chalk.green.bold("✔")
                        : chalk.yellow.bold("○");
                    const text = todo.done
                        ? chalk.strikethrough.gray(todo.text)
                        : chalk.white(todo.text);
                    const id = chalk.gray(`#${todo.id}`);
                    console.log(`  ${status} ${id} ${text}`);
                }
                console.log(Formatter.divider());
                console.log(
                    Formatter.info(
                        `${todos.filter((t) => !t.done).length} pending, ${todos.filter((t) => t.done).length} done`
                    )
                );
            });

        cmd
            .command("done <id>")
            .description("Mark a todo as completed")
            .action((id: string) => {
                try {
                    const numId = Validator.isPositiveNumber(id, "Todo ID");
                    const todos = this.loadTodos();
                    const todo = todos.find((t) => t.id === numId);
                    if (!todo) {
                        console.log(Formatter.error(`Todo #${numId} not found.`));
                        return;
                    }
                    todo.done = true;
                    this.saveTodos(todos);
                    console.log(Formatter.success(`Completed todo #${numId}: "${todo.text}"`));
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });

        cmd
            .command("remove <id>")
            .description("Remove a todo item")
            .action((id: string) => {
                try {
                    const numId = Validator.isPositiveNumber(id, "Todo ID");
                    const todos = this.loadTodos();
                    const idx = todos.findIndex((t) => t.id === numId);
                    if (idx === -1) {
                        console.log(Formatter.error(`Todo #${numId} not found.`));
                        return;
                    }
                    const removed = todos.splice(idx, 1)[0];
                    this.saveTodos(todos);
                    console.log(Formatter.success(`Removed todo #${numId}: "${removed.text}"`));
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
