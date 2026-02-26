#!/usr/bin/env node

import { CLIApp } from "./core/CLIApp";
import { GreetCommand } from "./commands/GreetCommand";
import { FileInfoCommand } from "./commands/FileInfoCommand";
import { WeatherCommand } from "./commands/WeatherCommand";
import { GithubCommand } from "./commands/GithubCommand";
import { QuoteCommand } from "./commands/QuoteCommand";
import { JokeCommand } from "./commands/JokeCommand";
import { TodoCommand } from "./commands/TodoCommand";
import { CalcCommand } from "./commands/CalcCommand";
import { PasswordCommand } from "./commands/PasswordCommand";
import { CountdownCommand } from "./commands/CountdownCommand";
import { SysInfoCommand } from "./commands/SysInfoCommand";
import { Base64Command } from "./commands/Base64Command";

// create the app and register all our commands
let app = new CLIApp();

app.addAll([
    new GreetCommand(),
    new FileInfoCommand(),
    new WeatherCommand(),
    new GithubCommand(),
    new QuoteCommand(),
    new JokeCommand(),
    new TodoCommand(),
    new CalcCommand(),
    new PasswordCommand(),
    new CountdownCommand(),
    new SysInfoCommand(),
    new Base64Command(),
]);

app.run();
