import { Command as Cmd } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

// wrote my own math parser here instead of using eval (eval is unsafe)
export class CalcCommand extends Command {
    constructor() {
        super("calc", "Evaluate a math expression");
    }

    // break the expression string into tokens (numbers and operators)
    private tokenize(expr: string): string[] {
        let tokens: string[] = [];
        let i = 0;
        while (i < expr.length) {
            if (expr[i] === " ") { i++; continue; }
            if ("+-*/()%^".includes(expr[i])) {
                tokens.push(expr[i]);
                i++;
            } else if (/\d/.test(expr[i]) || expr[i] === ".") {
                let num = "";
                while (i < expr.length && (/\d/.test(expr[i]) || expr[i] === ".")) {
                    num += expr[i]; i++;
                }
                tokens.push(num);
            } else {
                throw new Error(`Unexpected character: ${expr[i]}`);
            }
        }
        return tokens;
    }

    // handles + and -
    private parseExpr(tokens: string[], pos: { i: number }): number {
        let result = this.parseTerm(tokens, pos);
        while (pos.i < tokens.length && (tokens[pos.i] === "+" || tokens[pos.i] === "-")) {
            let op = tokens[pos.i++];
            let right = this.parseTerm(tokens, pos);
            result = op === "+" ? result + right : result - right;
        }
        return result;
    }

    // handles * / %
    private parseTerm(tokens: string[], pos: { i: number }): number {
        let result = this.parsePow(tokens, pos);
        while (pos.i < tokens.length && "*/% ".includes(tokens[pos.i])) {
            let op = tokens[pos.i++];
            let right = this.parsePow(tokens, pos);
            if (op === "*") result *= right;
            else if (op === "/") {
                if (right === 0) throw new Error("Can't divide by zero!");
                result /= right;
            }
            else result %= right;
        }
        return result;
    }

    // handles ^
    private parsePow(tokens: string[], pos: { i: number }): number {
        let base = this.parseFactor(tokens, pos);
        while (pos.i < tokens.length && tokens[pos.i] === "^") {
            pos.i++;
            base = Math.pow(base, this.parseFactor(tokens, pos));
        }
        return base;
    }

    // handles numbers and parentheses
    private parseFactor(tokens: string[], pos: { i: number }): number {
        if (tokens[pos.i] === "(") {
            pos.i++;
            let result = this.parseExpr(tokens, pos);
            if (tokens[pos.i] !== ")") throw new Error("Missing closing )");
            pos.i++;
            return result;
        }
        if (tokens[pos.i] === "-") {
            pos.i++;
            return -this.parseFactor(tokens, pos);
        }
        let num = parseFloat(tokens[pos.i]);
        if (isNaN(num)) throw new Error(`Not a number: ${tokens[pos.i]}`);
        pos.i++;
        return num;
    }

    register(program: Cmd) {
        program
            .command("calc <expression>")
            .description(this.desc)
            .action((expression: string) => {
                try {
                    let expr = Validator.mathExpr(expression);
                    let tokens = this.tokenize(expr);
                    let result = this.parseExpr(tokens, { i: 0 });

                    console.log(Formatter.header("🔢 CALCULATOR"));
                    console.log(Formatter.keyVal([
                        { k: "Expression", v: expr },
                        { k: "Result", v: String(result) },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
