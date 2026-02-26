import { Command as CommanderCommand } from "commander";
import ora from "ora";
import { Command } from "../core/Command";
import { APIClient } from "../core/APIClient";
import { Formatter } from "../core/Formatter";
import { Validator } from "../core/Validator";

interface GitHubUser {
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
    avatar_url: string;
}

export class GithubCommand extends Command {
    private api: APIClient;

    constructor() {
        super("github", "Fetch GitHub profile details for any user");
        this.api = new APIClient("https://api.github.com");
    }

    register(program: CommanderCommand): void {
        program
            .command("github <username>")
            .description(this.description)
            .action(async (username: string) => {
                try {
                    const validUser = Validator.isNonEmpty(username, "GitHub username");
                    const spinner = ora(`Fetching GitHub profile for ${validUser}...`).start();

                    const user = await this.api.get<GitHubUser>(`/users/${validUser}`);
                    spinner.stop();

                    console.log(Formatter.header(`🐙 GITHUB — ${user.login}`));
                    console.log(
                        Formatter.list([
                            { key: "Name", value: user.name || "N/A" },
                            { key: "Bio", value: user.bio || "N/A" },
                            { key: "Location", value: user.location || "N/A" },
                            { key: "Company", value: user.company || "N/A" },
                            { key: "Blog", value: user.blog || "N/A" },
                            { key: "Repos", value: String(user.public_repos) },
                            { key: "Followers", value: String(user.followers) },
                            { key: "Following", value: String(user.following) },
                            { key: "Profile", value: user.html_url },
                            {
                                key: "Joined",
                                value: new Date(user.created_at).toLocaleDateString(),
                            },
                        ])
                    );
                    console.log(Formatter.divider());
                } catch (err: any) {
                    console.log(Formatter.error(err.message));
                }
            });
    }
}
