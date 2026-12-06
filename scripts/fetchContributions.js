import { mkdir, writeFile } from "node:fs/promises";

const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "Content-Type": "application/json",
        "User-Agent": "Portfolio",
    },
    body: JSON.stringify({
        query: `
            query ($username: String!) {
                user(login: $username) {
                    contributionsCollection {
                        contributionCalendar {
                            weeks {
                                contributionDays {
                                    date
                                    contributionCount
                                    contributionLevel
                                }
                            }
                        }
                    }
                }
            }
        `,
        variables: {
            username: process.env.GITHUB_USERNAME,
        },
    }),
});

if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
}

const { data, errors } = await response.json();

if (errors?.length) {
    throw new Error(JSON.stringify(errors));
}

const levels = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
};

const contributions = data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap((week) => week.contributionDays)
    .map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: levels[day.contributionLevel],
    }));

await mkdir("public/data", { recursive: true });

await writeFile("public/data/contributions.jsonl", contributions.map((day) => JSON.stringify(day)).join("\n") + "\n");

console.log(`Saved ${contributions.length} contribution days.`);
