import { Command as CommanderCommand } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class CalcCommand extends Command {
    constructor() {
        super("calc", "Evaluate a mathematical expression safely");
    }

    private evaluate(expression: string): number {
        const tokens = this.tokenize(expression);
        const result = this.parseExpression(tokens, { pos: 0 });
        return result;
    }

    private tokenize(expr: string): string[] {
        const tokens: string[] = [];
        let i = 0;
        while (i < expr.length) {
            if (expr[i] === " ") {
                i++;
                continue;
            }
            if ("+-*/()%^".includes(expr[i])) {
                tokens.push(expr[i]);
                i++;
            } else if (/\d/.test(expr[i]) || expr[i] === ".") {
                let num = "";
                while (i < expr.length && (/\d/.test(expr[i]) || expr[i] === ".")) {
                    num += expr[i];
                    i++;
                }
                tokens.push(num);
            } else {
                throw new Error(`Unexpected character: ${expr[i]}`);
            }
        }
        return tokens;
    }

    private parseExpression(
        tokens: string[],
        ctx: { pos: number }
    ): number {
        let result = this.parseTerm(tokens, ctx);
        while (ctx.pos < tokens.length) {
            const op = tokens[ctx.pos];
            if (op !== "+" && op !== "-") break;
            ctx.pos++;
            const right = this.parseTerm(tokens, ctx);
            result = op === "+" ? result + right : result - right;
        }
        return result;
    }

    private parseTerm(tokens: string[], ctx: { pos: number }): number {
        let result = this.parsePower(tokens, ctx);
        while (ctx.pos < tokens.length) {
            const op = tokens[ctx.pos];
            if (op !== "*" && op !== "/" && op !== "%") break;
            ctx.pos++;
            const right = this.parsePower(tokens, ctx);
            if (op === "*") result *= right;
            else if (op === "/") {
                if (right === 0) throw new Error("Division by zero");
                result /= right;
            } else result %= right;
        }
        return result;
    }

    private parsePower(tokens: string[], ctx: { pos: number }): number {
        let base = this.parseFactor(tokens, ctx);
        while (ctx.pos < tokens.length && tokens[ctx.pos] === "^") {
            ctx.pos++;
            const exp = this.parseFactor(tokens, ctx);
            base = Math.pow(base, exp);
        }
        return base;
    }

    private parseFactor(tokens: string[], ctx: { pos: number }): number {
        if (tokens[ctx.pos] === "(") {
            ctx.pos++;
            const result = this.parseExpression(tokens, ctx);
            if (tokens[ctx.pos] !== ")") throw new Error("Missing closing parenthesis");
            ctx.pos++;
            return result;
        }
        if (tokens[ctx.pos] === "-") {
            ctx.pos++;
            return -this.parseFactor(tokens, ctx);
        }
        const num = parseFloat(tokens[ctx.pos]);
        if (isNaN(num)) throw new Error(`Invalid number: ${tokens[ctx.pos]}`);
        ctx.pos++;
        return num;
    }

    register(program: CommanderCommand): void {
        program
            .command("calc <expression>")
            .description(this.description)
            .action((expression: string) => {
                try {
                    const validExpr = Validator.isSafeMathExpression(expression);
                    const result = this.evaluate(validExpr);

                    console.log(Formatter.header("🔢 CALCULATOR"));
                    console.log(
                        Formatter.list([
                            { key: "Expression", value: validExpr },
                            { key: "Result", value: String(result) },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
