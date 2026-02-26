# ⚡ DevTool CLI

A feature-rich developer CLI tool built with **Node.js + TypeScript** using **Object-Oriented Programming** principles. Includes **12 commands**, **4 API integrations**, colored output, spinners, input validation, and more.

![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

---

## 🏗️ Architecture

The project follows **OOP principles** with a clean class hierarchy:

```
src/
├── core/
│   ├── Command.ts        # Abstract base class for all commands
│   ├── CLIApp.ts          # App orchestrator — registers & runs commands
│   ├── APIClient.ts       # Axios wrapper with centralized error handling
│   ├── Validator.ts       # Input validation utility class
│   └── Formatter.ts       # Chalk-based colored output formatting
├── commands/
│   ├── GreetCommand.ts    # Personalized greeting
│   ├── FileInfoCommand.ts # File metadata viewer
│   ├── WeatherCommand.ts  # 🌐 Weather API (wttr.in)
│   ├── GithubCommand.ts   # 🌐 GitHub API (api.github.com)
│   ├── QuoteCommand.ts    # 🌐 Quote API (zenquotes.io)
│   ├── JokeCommand.ts     # 🌐 Joke API (v2.jokeapi.dev)
│   ├── TodoCommand.ts     # Persistent todo manager
│   ├── CalcCommand.ts     # Math expression evaluator
│   ├── PasswordCommand.ts # Secure password generator
│   ├── CountdownCommand.ts# Animated countdown timer
│   ├── SysInfoCommand.ts  # System information display
│   └── Base64Command.ts   # Base64 encode/decode
└── index.ts               # Entry point
```

Every command extends the abstract `Command` class and implements the `register()` method.  
The `CLIApp` class acts as the orchestrator, registering all commands via `registerAll()`.

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v18 or higher
- **npm** v8 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/AKASHDHARDUBEY/devtool-cli.git
cd devtool-cli

# Install dependencies
npm install

# Build the project
npm run build

# (Optional) Link globally to use 'devtool' anywhere
npm link
```

### Running Commands

```bash
# After build, run directly:
node dist/index.js <command> [options]

# Or if globally linked:
devtool <command> [options]
```

---

## 📖 Available Commands

### 1. `greet <name>` — Personalized Greeting
```bash
devtool greet Akash
devtool greet Akash --shout    # Uppercase greeting
```

### 2. `fileinfo <path>` — File Information
```bash
devtool fileinfo package.json
devtool fileinfo ./src/index.ts
```

### 3. `weather <city>` — Current Weather *(API: wttr.in)*
```bash
devtool weather London
devtool weather "New York" --fahrenheit
```

### 4. `github <username>` — GitHub Profile *(API: api.github.com)*
```bash
devtool github AKASHDHARDUBEY
devtool github torvalds
```

### 5. `quote` — Random Inspirational Quote *(API: zenquotes.io)*
```bash
devtool quote
```

### 6. `joke` — Random Joke *(API: v2.jokeapi.dev)*
```bash
devtool joke
devtool joke --category Pun
devtool joke -c Misc
```

### 7. `todo` — Todo Manager (add / list / done / remove)
```bash
devtool todo add "Buy groceries"
devtool todo add "Finish project"
devtool todo list
devtool todo list --all          # Include completed items
devtool todo done 1              # Mark #1 as completed
devtool todo remove 2            # Delete #2
```

### 8. `calc <expression>` — Calculator
```bash
devtool calc "2 + 3 * 4"
devtool calc "(10 + 5) / 3"
devtool calc "2 ^ 10"
```

### 9. `password` — Password Generator
```bash
devtool password
devtool password --length 24
devtool password --length 32 --no-symbols
devtool password --count 5       # Generate 5 passwords
```

### 10. `countdown <seconds>` — Countdown Timer
```bash
devtool countdown 10
devtool countdown 5 --message "Break is over!"
```

### 11. `sysinfo` — System Information
```bash
devtool sysinfo
```

### 12. `base64` — Base64 Encode / Decode
```bash
devtool base64 encode "Hello World"
devtool base64 decode "SGVsbG8gV29ybGQ="
```

### General
```bash
devtool --version     # Show version
devtool --help        # Show all commands
devtool <cmd> --help  # Show help for a specific command
```

---

## 🌐 API Integrations

| API | Endpoint | Used In | Auth |
|-----|----------|---------|------|
| **wttr.in** | `https://wttr.in/<city>?format=j1` | `weather` | None |
| **GitHub** | `https://api.github.com/users/<user>` | `github` | None |
| **ZenQuotes** | `https://zenquotes.io/api/random` | `quote` | None |
| **JokeAPI** | `https://v2.jokeapi.dev/joke/<category>` | `joke` | None |

---

## ✨ Bonus Features

- ✅ **Colored CLI output** — powered by Chalk
- ✅ **Loading spinners** — powered by Ora (on all API calls)
- ✅ **Help descriptions** — `--help` on every command
- ✅ **Version command** — `devtool --version`
- ✅ **Input validation** — `Validator` class with type-safe checks
- ✅ **Flags & options** — `--shout`, `--fahrenheit`, `--length`, `--no-symbols`, `--count`, `--category`, `--message`, `--all`
- ✅ **OOP architecture** — abstract classes, inheritance, encapsulation

---

## 🛠️ Tech Stack

- **Node.js** — Runtime
- **TypeScript** — Type-safe language
- **Commander.js** — CLI framework
- **Axios** — HTTP client
- **Chalk** — Terminal colors
- **Ora** — Elegant spinners

---

## 📄 License

MIT © [AKASHDHARDUBEY](https://github.com/AKASHDHARDUBEY)
