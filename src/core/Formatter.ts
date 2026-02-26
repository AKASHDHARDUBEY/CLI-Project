import chalk from "chalk";

export class Formatter {
    static success(message: string): string {
        return chalk.green.bold("✔ ") + chalk.green(message);
    }

    static error(message: string): string {
        return chalk.red.bold("✖ ") + chalk.red(message);
    }

    static info(message: string): string {
        return chalk.cyan.bold("ℹ ") + chalk.cyan(message);
    }

    static warning(message: string): string {
        return chalk.yellow.bold("⚠ ") + chalk.yellow(message);
    }

    static highlight(message: string): string {
        return chalk.magenta.bold(message);
    }

    static label(key: string, value: string): string {
        return chalk.gray(key + ": ") + chalk.white.bold(value);
    }

    static header(title: string): string {
        const line = chalk.gray("─".repeat(40));
        return `\n${line}\n  ${chalk.bold.cyan(title)}\n${line}`;
    }

    static divider(): string {
        return chalk.gray("─".repeat(40));
    }

    static list(items: { key: string; value: string }[]): string {
        const maxKeyLen = Math.max(...items.map((i) => i.key.length));
        return items
            .map(
                (item) =>
                    chalk.gray("  │ ") +
                    chalk.white(item.key.padEnd(maxKeyLen)) +
                    chalk.gray(" : ") +
                    chalk.bold.white(item.value)
            )
            .join("\n");
    }

    static banner(text: string): string {
        const border = chalk.cyan("═".repeat(text.length + 4));
        return `${border}\n${chalk.cyan("║")} ${chalk.bold.white(text)} ${chalk.cyan("║")}\n${border}`;
    }
}
