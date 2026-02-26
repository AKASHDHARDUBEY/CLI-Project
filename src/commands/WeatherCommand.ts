import { Command as CommanderCommand } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

export class WeatherCommand extends Command {
    private api: APIClient;

    constructor() {
        super("weather", "Get current weather for any city worldwide");
        this.api = new APIClient("https://wttr.in");
    }

    register(program: CommanderCommand): void {
        program
            .command("weather <city>")
            .description(this.description)
            .option("-f, --fahrenheit", "Show temperature in Fahrenheit")
            .action(async (city: string, options: { fahrenheit?: boolean }) => {
                try {
                    const validCity = Validator.isNonEmpty(city, "City name");
                    const spinner = ora(`Fetching weather for ${validCity}...`).start();

                    const data: any = await this.api.get(
                        `/${encodeURIComponent(validCity)}?format=j1`
                    );

                    spinner.stop();

                    const current = data.current_condition[0];
                    const tempC = current.temp_C;
                    const tempF = current.temp_F;
                    const desc = current.weatherDesc[0].value;
                    const humidity = current.humidity;
                    const windSpeed = current.windspeedKmph;
                    const feelsLikeC = current.FeelsLikeC;
                    const feelsLikeF = current.FeelsLikeF;
                    const uvIndex = current.uvIndex;
                    const visibility = current.visibility;
                    const areaName = data.nearest_area[0].areaName[0].value;
                    const country = data.nearest_area[0].country[0].value;

                    const temp = options.fahrenheit ? `${tempF}°F` : `${tempC}°C`;
                    const feelsLike = options.fahrenheit
                        ? `${feelsLikeF}°F`
                        : `${feelsLikeC}°C`;

                    console.log(Formatter.header(`🌤️  WEATHER — ${areaName}, ${country}`));
                    console.log(
                        Formatter.list([
                            { key: "Condition", value: desc },
                            { key: "Temperature", value: temp },
                            { key: "Feels Like", value: feelsLike },
                            { key: "Humidity", value: `${humidity}%` },
                            { key: "Wind Speed", value: `${windSpeed} km/h` },
                            { key: "UV Index", value: uvIndex },
                            { key: "Visibility", value: `${visibility} km` },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
