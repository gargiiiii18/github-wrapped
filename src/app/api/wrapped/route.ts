import { NextRequest, NextResponse } from "next/server";
import { GitHubRepo, topRepo } from "../../../../types/githubRepo";


export function parseLinkHeaderForTotalCommits(link: string) : Number{
    const match = link.match(/&page=(\d+)>; rel="last"/);
    return match ? parseInt(match[1]) : 1;
}

export async function GET(req: NextRequest){
    const githubToken = process.env.GITHUB_PAT;

    const username = "gargiiiii18"
    // const username = req.nextUrl.searchParams.get("username");
    try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
            headers: {
                "Authorization": `Bearer ${githubToken}`,
                "Accept": "application/vnd.github+json"
            }
        });

        const repoData = await res.json();

        const repos2025 = await repoData.filter((repo: { pushed_at: string | Date; updated_at: string | Date; }) => (new Date(repo.pushed_at) > new Date('2025-01-01') && new Date(repo.pushed_at) <= new Date('2025-12-31')) || (new Date(repo.updated_at) >= new Date('2025-01-01') && new Date(repo.updated_at) <= new Date('2025-12-31')));


        const reposCreated2025 = await repoData.filter((repo: { created_at: string | Date; updated_at: string | Date; }) => (new Date(repo.created_at) >= new Date('2025-01-01') && new Date(repo.created_at) <= new Date('2025-12-31')));

        const topRepos2025 = await Promise.all(
            repos2025.map(async (repo: GitHubRepo) => {
                const res = await fetch(`https://api.github.com/repos/${username}/${repo.name}/commits?author=${username}&since=2025-01-01T00:00:00Z&until=2025-12-31T23:59:59Z&per_page=1`,
                    {
                        headers: {
                            "Authorization": `Bearer ${githubToken}`,
                            "Accept": "application/vnd.github+json"
                        },
                    }
                );
                const total = res.headers.get("link") ? parseLinkHeaderForTotalCommits(res.headers.get("link")!) : (await res.json()).length;

                return { 
                    name: repo.name,
                    commits: total,
                    description: repo.description
                }
            })
        )

        console.log(repos2025);

        const top5Repos2025 = topRepos2025.sort((a : topRepo, b : topRepo) => b.commits - a.commits).slice(0, 5);

        return NextResponse.json({status: 200, message: "Data fetched", 
            top5Repos2025: top5Repos2025,
            
        });
        
    } catch (error) {
        console.log(error);
    }
}