# ⚡ DevTool CLI

A developer CLI tool built with **Node.js + TypeScript**. Uses OOP (classes, inheritance, encapsulation), integrates with 4 free APIs, and has 12 commands.

---

## Project Structure

```
src/
├── core/
│   ├── Command.ts       ← abstract base class (all commands extend this)
│   ├── CLIApp.ts        ← sets up and runs the CLI
│   ├── APIClient.ts     ← axios wrapper for API calls
│   ├── Validator.ts     ← input checking helpers
│   └── Formatter.ts     ← chalk-based colored output
├── commands/
│   ├── GreetCommand.ts
│   ├── FileInfoCommand.ts
│   ├── WeatherCommand.ts     ← uses wttr.in API
│   ├── GithubCommand.ts      ← uses GitHub API
│   ├── QuoteCommand.ts       ← uses ZenQuotes API
│   ├── JokeCommand.ts        ← uses JokeAPI
│   ├── TodoCommand.ts
│   ├── CalcCommand.ts
│   ├── PasswordCommand.ts
│   ├── CountdownCommand.ts
│   ├── SysInfoCommand.ts
│   └── Base64Command.ts
└── index.ts             ← entry point
```

---

## Setup

```bash
# 1. clone the repo
git clone https://github.com/AKASHDHARDUBEY/devtool-cli.git
cd devtool-cli

# 2. install stuff
npm install

# 3. build it
npm run build

# 4. run any command
node dist/index.js <command>

# (optional) link it globally so you can just type "devtool"
npm link
```

**Requirements:** Node.js 18+, npm 8+

---

## Commands

### 1. greet — say hello
```bash
devtool greet Akash
devtool greet Akash --shout
```

### 2. fileinfo — check file details
```bash
devtool fileinfo package.json
```

### 3. weather — get current weather (API: wttr.in)
```bash
devtool weather Mumbai
devtool weather London --fahrenheit
```

### 4. github — look up a GitHub profile (API: github.com)
```bash
devtool github AKASHDHARDUBEY
devtool github torvalds
```

### 5. quote — random inspirational quote (API: zenquotes.io)
```bash
devtool quote
```

### 6. joke — random joke (API: jokeapi.dev)
```bash
devtool joke
devtool joke --category Pun
```

### 7. todo — manage todos
```bash
devtool todo add "Buy groceries"
devtool todo list
devtool todo list --all
devtool todo done 1
devtool todo remove 1
```

### 8. calc — do math
```bash
devtool calc "2 + 3 * 4"
devtool calc "(10 + 5) / 3"
devtool calc "2 ^ 10"
```

### 9. password — generate passwords
```bash
devtool password
devtool password --length 24
devtool password --no-symbols
devtool password --count 5
```

### 10. countdown — countdown timer
```bash
devtool countdown 10
devtool countdown 5 --message "Break over!"
```

### 11. sysinfo — system info
```bash
devtool sysinfo
```

### 12. base64 — encode/decode
```bash
devtool base64 encode "Hello World"
devtool base64 decode "SGVsbG8gV29ybGQ="
```

### Other
```bash
devtool --version
devtool --help
devtool <command> --help
```

---

## APIs Used

| API | URL | Command |
|-----|-----|---------|
| wttr.in | https://wttr.in | `weather` |
| GitHub | https://api.github.com | `github` |
| ZenQuotes | https://zenquotes.io | `quote` |
| JokeAPI | https://v2.jokeapi.dev | `joke` |

All free, no API keys needed.

---

## Tech Stack

- Node.js + TypeScript
- Commander.js (CLI framework)
- Axios (HTTP)
- Chalk (colors)
- Ora (loading spinners)

---

## License

MIT
