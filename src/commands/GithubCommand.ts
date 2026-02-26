import { Command as Cmd } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

// shape of what github gives us back
interface GHUser {
    login: string;
    name: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    location: string | null;
    company: string | null;
    blog: string | null;
    html_url: string;
    created_at: string;
}

export class GithubCommand extends Command {
    private api: APIClient;

    constructor() {
        super("github", "Look up any GitHub user's profile");
        this.api = new APIClient("https://api.github.com");
    }

    register(program: Cmd) {
        program
            .command("github <username>")
            .description(this.desc)
            .action(async (username: string) => {
                try {
                    let user = Validator.notEmpty(username, "Username");
                    let spin = ora(`Looking up ${user} on GitHub...`).start();

                    let data = await this.api.get<GHUser>(`/users/${user}`);
                    spin.stop();

                    console.log(Formatter.header(`🐙 GITHUB — ${data.login}`));
                    console.log(Formatter.keyVal([
                        { k: "Name", v: data.name || "N/A" },
                        { k: "Bio", v: data.bio || "N/A" },
                        { k: "Location", v: data.location || "N/A" },
                        { k: "Company", v: data.company || "N/A" },
                        { k: "Blog", v: data.blog || "N/A" },
                        { k: "Repos", v: String(data.public_repos) },
                        { k: "Followers", v: String(data.followers) },
                        { k: "Following", v: String(data.following) },
                        { k: "Profile", v: data.html_url },
                        { k: "Joined", v: new Date(data.created_at).toLocaleDateString() },
                    ]));
                    console.log(Formatter.line());
                } catch (e: any) {
                    console.log(Formatter.err(e.message));
                }
            });
    }
}
