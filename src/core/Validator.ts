// helper class for checking user inputs before doing stuff
export class Validator {

    static notEmpty(val: string, label = "Input"): string {
        let trimmed = val.trim();
        if (!trimmed) throw new Error(`${label} can't be empty`);
        return trimmed;
    }

    static positiveNum(val: string, label = "Value"): number {
        let n = Number(val);
        if (isNaN(n) || n <= 0) throw new Error(`${label} must be a positive number`);
        return n;
    }

    static oneOf(val: string, allowed: string[], label = "Value"): string {
        let lower = val.toLowerCase();
        if (!allowed.includes(lower)) {
            throw new Error(`${label} must be one of: ${allowed.join(", ")}`);
        }
        return lower;
    }

    // only allow digits, operators, spaces, parens in math expressions
    static mathExpr(expr: string): string {
        let s = expr.trim();
        if (!/^[\d\s+\-*/().%^]+$/.test(s)) {
            throw new Error("Only numbers and +, -, *, /, (, ), %, ^ are allowed");
        }
        return s;
    }
}
