import { Command as Cmd } from "commander";
import { Command } from "../core/Command";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class Base64Command extends Command {
    constructor() {
        super("base64", "Encode or decode base64 strings");
    }

    register(program: Cmd) {
        let cmd = program.command("base64").description(this.desc);

        cmd.command("encode <text>")
            .description("encode text to base64")
            .action((text: string) => {
                try {
                    Validator.notEmpty(text, "Text");
                    let result = Buffer.from(text, "utf-8").toString("base64");
                    console.log(Formatter.header("🔤 BASE64 ENCODE"));
                    console.log(Formatter.keyVal([
                        { k: "Input", v: text },
                        { k: "Encoded", v: result },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });

        cmd.command("decode <text>")
            .description("decode base64 to text")
            .action((text: string) => {
                try {
                    Validator.notEmpty(text, "Base64 string");
                    let result = Buffer.from(text, "base64").toString("utf-8");
                    console.log(Formatter.header("🔤 BASE64 DECODE"));
                    console.log(Formatter.keyVal([
                        { k: "Input", v: text },
                        { k: "Decoded", v: result },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
