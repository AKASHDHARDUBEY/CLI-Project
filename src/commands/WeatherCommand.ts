import { Command as Cmd } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class WeatherCommand extends Command {
    private api: APIClient;

    constructor() {
        super("weather", "Check current weather for any city");
        this.api = new APIClient("https://wttr.in");
    }

    register(program: Cmd) {
        program
            .command("weather <city>")
            .description(this.desc)
            .option("-f, --fahrenheit", "show temp in Fahrenheit")
            .action(async (city: string, opts: any) => {
                try {
                    let c = Validator.notEmpty(city, "City");
                    let spin = ora(`Fetching weather for ${c}...`).start();

                    let data: any = await this.api.get(`/${encodeURIComponent(c)}?format=j1`);
                    spin.stop();

                    let cur = data.current_condition[0];
                    let area = data.nearest_area[0];
                    let temp = opts.fahrenheit ? cur.temp_F + "°F" : cur.temp_C + "°C";
                    let feels = opts.fahrenheit ? cur.FeelsLikeF + "°F" : cur.FeelsLikeC + "°C";

                    console.log(Formatter.header(`🌤️  WEATHER — ${area.areaName[0].value}, ${area.country[0].value}`));
                    console.log(Formatter.keyVal([
                        { k: "Condition", v: cur.weatherDesc[0].value },
                        { k: "Temperature", v: temp },
                        { k: "Feels Like", v: feels },
                        { k: "Humidity", v: cur.humidity + "%" },
                        { k: "Wind", v: cur.windspeedKmph + " km/h" },
                        { k: "UV Index", v: cur.uvIndex },
                        { k: "Visibility", v: cur.visibility + " km" },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
