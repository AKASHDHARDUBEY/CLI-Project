import { Command as CommanderCommand } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class Base64Command extends Command {
    constructor() {
        super("base64", "Encode or decode Base64 strings");
    }

    register(program: CommanderCommand): void {
        const cmd = program.command("base64").description(this.description);

        cmd
            .command("encode <text>")
            .description("Encode text to Base64")
            .action((text: string) => {
                try {
                    Validator.isNonEmpty(text, "Text");
                    const encoded = Buffer.from(text, "utf-8").toString("base64");

                    console.log(Formatter.header("🔤 BASE64 ENCODE"));
                    console.log(
                        Formatter.list([
                            { key: "Input", value: text },
                            { key: "Encoded", value: encoded },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });

        cmd
            .command("decode <text>")
            .description("Decode Base64 to text")
            .action((text: string) => {
                try {
                    Validator.isNonEmpty(text, "Base64 text");
                    const decoded = Buffer.from(text, "base64").toString("utf-8");

                    console.log(Formatter.header("🔤 BASE64 DECODE"));
                    console.log(
                        Formatter.list([
                            { key: "Input", value: text },
                            { key: "Decoded", value: decoded },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
