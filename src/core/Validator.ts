export class Validator {
    static isNonEmpty(value: string, fieldName: string = "Input"): string {
        const trimmed = value.trim();
        if (trimmed.length === 0) {
            throw new Error(`${fieldName} cannot be empty.`);
        }
        return trimmed;
    }

    static isPositiveNumber(value: string, fieldName: string = "Value"): number {
        const num = Number(value);
        if (isNaN(num) || num <= 0) {
            throw new Error(`${fieldName} must be a positive number.`);
        }
        return num;
    }

    static isValidFilename(value: string): string {
        const trimmed = value.trim();
        if (trimmed.length === 0) {
            throw new Error("Filename cannot be empty.");
        }
        const invalidChars = /[<>:"|?*]/;
        if (invalidChars.test(trimmed)) {
            throw new Error(`Filename contains invalid characters: ${trimmed}`);
        }
        return trimmed;
    }

    static isOneOf(value: string, options: string[], fieldName: string = "Value"): string {
        const lower = value.toLowerCase();
        if (!options.includes(lower)) {
            throw new Error(
                `${fieldName} must be one of: ${options.join(", ")}. Got: "${value}"`
            );
        }
        return lower;
    }

    static isSafeMathExpression(expr: string): string {
        const trimmed = expr.trim();
        if (!/^[\d\s+\-*/().%^]+$/.test(trimmed)) {
            throw new Error(
                "Expression contains invalid characters. Only numbers and +, -, *, /, (, ), %, ^ are allowed."
            );
        }
        return trimmed;
    }
}
