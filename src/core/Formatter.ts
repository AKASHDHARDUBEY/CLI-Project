import chalk from "chalk";

// handles all the pretty printing stuff — colors, headers, etc
export class Formatter {

    static ok(msg: string) {
        return chalk.green.bold("✔ ") + chalk.green(msg);
    }

    static err(msg: string) {
        return chalk.red.bold("✖ ") + chalk.red(msg);
    }

    static info(msg: string) {
        return chalk.cyan.bold("ℹ ") + chalk.cyan(msg);
    }

    static warn(msg: string) {
        return chalk.yellow.bold("⚠ ") + chalk.yellow(msg);
    }

    static bold(msg: string) {
        return chalk.magenta.bold(msg);
    }

    // prints a nice header with lines above and below
    static header(title: string) {
        let line = chalk.gray("─".repeat(40));
        return `\n${line}\n  ${chalk.bold.cyan(title)}\n${line}`;
    }

    static line() {
        return chalk.gray("─".repeat(40));
    }

    // prints a list of key-value pairs nicely aligned
    static keyVal(items: { k: string; v: string }[]) {
        let maxLen = Math.max(...items.map((i) => i.k.length));
        return items
            .map(
                (item) =>
                    chalk.gray("  │ ") +
                    chalk.white(item.k.padEnd(maxLen)) +
                    chalk.gray(" : ") +
                    chalk.bold.white(item.v)
            )
            .join("\n");
    }

    // a boxed banner thing
    static banner(text: string) {
        let border = chalk.cyan("═".repeat(text.length + 4));
        return `${border}\n${chalk.cyan("║")} ${chalk.bold.white(text)} ${chalk.cyan("║")}\n${border}`;
    }
}
