import { NextRequest, NextResponse } from "next/server";
import { GitHubRepo, topRepo, commitData, apiData, contributionWeek, contributionDay, contributionsGraph } from "../../../../types/githubRepo";
import { QUERY_CONTRIBUTION_CALENDAR, QUERY_CONTRIBUTIONS, QUERY_PRS, QUERY_USERPROFILE } from "../../../../GraphQL/queries";

export async function fetchTop5Repos2025(username: string, githubToken: string | undefined){
    let totalStarsEarned = 0;
    
    const langMap: Record<string, number> = {};
    try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
            headers: {
                "Authorization": `Bearer ${githubToken}`,
                "Accept": "application/vnd.github+json"
            }
        });

        const repoData = await res.json();

        const repos2025 = await repoData.filter((repo: { pushed_at: string | Date; updated_at: string | Date; }) => (new Date(repo.pushed_at) > new Date('2025-01-01') && new Date(repo.pushed_at) <= new Date('2025-12-31')) || (new Date(repo.updated_at) >= new Date('2025-01-01') && new Date(repo.updated_at) <= new Date('2025-12-31')));  

        // console.log(repos2025);
        

const topRepos2025 = await Promise.all(

            repos2025.map(async (repo: GitHubRepo) => {
                const commitsRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}/commits?author=${username}&since=2025-01-01T00:00:00Z&until=2025-12-31T23:59:59Z&per_page=1`,
                    {
                        headers: {
                            "Authorization": `Bearer ${githubToken}`,
                            "Accept": "application/vnd.github+json"
                        },
                    }
                );

                const commitsData : commitData[] = await commitsRes.json();
                // console.log(commitsData);
                
                
                const total = commitsRes.headers.get("link") ? parseLinkHeaderForTotalCommits(commitsRes.headers.get("link")!) : commitsData.length;

                // allCommitDates.push(repo.)

                const starsEarnedRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}`,
                    {
                        headers: {
                            "Authorization": `Bearer ${githubToken}`,
                            "Accept": "application/vnd.github+json"
                        },
                    }
                );

                const starsData = await starsEarnedRes.json();
                
                const starCountForRepo = starsData.stargazers_count;
                totalStarsEarned += starCountForRepo;

                const langDataRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}/languages`,
                    {
                        headers: {
                            "Authorization": `Bearer ${githubToken}`,
                            "Accept": "application/vnd.github+json"
                        },
                    }
                );

                const langData: Record<string, number> = await langDataRes.json();
                // console.log(langData);


                // for(const langObj of langData as Record<string, number>[]){
                    for(const [lang, bytes] of Object.entries(langData)){
                        if(lang === 'Jupyter Notebook') continue;
                        langMap[lang] = (langMap[lang] || 0) + bytes;
                    }
                // }
        
                

                return { 
                    name: repo.name,
                    commits: total,
                    stars: starCountForRepo,
                    description: repo.description,
                }
            })

        )

    //  console.log(langMap);
        

    const top5Repos2025 = topRepos2025.filter(r => r.commits).sort((a : topRepo, b : topRepo) => b.commits - a.commits).slice(0, 5);

    const totalBytes = Object.values(langMap).reduce((a, b) => a+b, 0) || 1;
    // console.log(totalBytes);
        
     for(const [lang] of Object.entries(langMap) as [string, number][]){
            langMap[lang] = Number(((langMap[lang]/totalBytes)*100).toFixed(0));
        }

    //   console.log(langMap);  
    const sortedLangMap = Object.entries(langMap)  .sort(([ ,a], [ ,b]) => b - a).map(([lang, percent]) => ({lang, percent})).slice(0, 5);

    return {
        top5Repos2025,
        totalStarsEarned,
        sortedLangMap
    }
    } catch (error) {
        throw new Error("Error fetching top 5 repos")
    }
}

export async function fetchUserProfile(username: string, githubToken: string | undefined){
    try {
       const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_USERPROFILE,
            variables: {username},
        }),
    }); 

    const userData = await res.json();

    // console.log(JSON.stringify(userData, null, 2));
    return {
        userName: userData.data.user.name,
        userLogin: userData.data.user.login,
        userPfpUrl: userData.data.user.avatarUrl
    }
    

    } catch (error) {
        throw new Error("GraphQL query failed");   
    }
}

export async function fetchTotalContributions(username: string, githubToken: string | undefined) {
    
    try {

    const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_CONTRIBUTIONS,
            variables: {username},
        }),
    });

    const contributionData = await res.json();
    // console.log(JSON.stringify(contributionData, null, 2));

    return {
        totalContributions: contributionData.data.user.contributionsCollection.contributionCalendar.totalContributions
    } 
    } catch (error) {
        throw new Error("GraphQL query failed");
    }
    
}

export async function fetchPRData(username: string, githubToken: string | undefined) {
    try {
   const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_PRS,
            variables: {username},
        }),
    });

    const prData = await res.json();
    // console.log(JSON.stringify(prData, null, 2));

    const prsOpened = prData.data.user.prOpened.nodes.filter((pr: any) => {
        const created = new Date(pr.createdAt);
        return created > new Date("2025-01-01") && created < new Date("2025-12-31")
    }).length;

    const prsMerged = prData.data.user.prMerged.nodes.filter((pr: any) => {
        const merged = new Date(pr.mergedAt);
        return merged > new Date("2025-01-01") && merged < new Date("2025-12-31")
    }).length;

    return {
        prsOpened,
        prsMerged,
        prsReview: prData.data.user.contributionsCollection.prReviewed.totalCount,
        prsReviewComments: prData.data.user.contributionsCollection.prComments.totalCount    
    }

    } catch (error) {
        throw new Error("GraphQL query failed");
    }
}

export async function getContributionsGraph(username: string, githubToken: string | undefined) : Promise<contributionsGraph>{
    try {
        const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_CONTRIBUTION_CALENDAR,
            variables: {
                username,
                from: "2025-01-01T00:00:00Z",
                to: "2025-12-31T23:59:59Z"
            },
        }),
    });

    const contributionsGraphData = await res.json();
    // console.log(JSON.stringify(contributionsGraphData, null, 2));

    const calendar = contributionsGraphData.data.user.contributionsCollection.contributionCalendar;

    const contributionsGraph : contributionsGraph = {
        totalContributions: calendar.totalCommitContributions,
        weeks: calendar.weeks.map((week: contributionWeek) => ({
            contributionDays: week.contributionDays.map((day: contributionDay) => ({
                date: day.date,
                contributionCount: day.contributionCount,
                color: day.color,
                weekday: day.weekday
            })
        )
        })
    )
    }
    // console.log(JSON.stringify(contributionsGraph, null, 2));
    return contributionsGraph

    } catch (error) {
        throw new Error("GraphQL query failed")
    }
}

export async function GET(req: NextRequest) {
    const githubToken = process.env.GITHUB_PAT;

    const username = "gargiiiii18";
    const {userName, userLogin, userPfpUrl} = await fetchUserProfile(username, githubToken)
    const {totalContributions} = await fetchTotalContributions(username, githubToken);
    const {top5Repos2025, totalStarsEarned, sortedLangMap} = await fetchTop5Repos2025(username, githubToken);
    const contributionsGraph = await getContributionsGraph(username, githubToken);
    // const totalContributions = userStats.
    const {prsOpened, prsMerged, prsReview, prsReviewComments} = await fetchPRData(username, githubToken);

    return NextResponse.json({status: 200, message: "Data fetched", 
            // repos2025: repos2025,
            // topRepos2025: topRepos2025,
            top5Repos2025: top5Repos2025,
            totalStarsEarned: totalStarsEarned,
            userPfpUrl: userPfpUrl,
            userName: userName,
            userLogin: userLogin,
            totalContributions: totalContributions,
            prData: {
                prsOpened,
                prsMerged,
                prsReview,
                prsReviewComments
            },
            langMap: sortedLangMap,
            contributionsGraph
        });

}


export function parseLinkHeaderForTotalCommits(link: string) : Number{
    const match = link.match(/&page=(\d+)>; rel="last"/);
    return match ? parseInt(match[1]) : 1;
}

export function longestStreakCalculator(dates: string[]) : Number{
    if(dates.length == 0) return 0;

     let longest = 1;
     let current = 1;

     for(let i=1; i<dates.length; i++){
        const prev = dates[i-1];
        const curr = dates[i];

        const diff: number = (new Date(curr).getTime() - new Date(prev).getTime())/(1000*60*60*24);

        if(diff === 1){
            current++;
            longest = Math.max(longest, current);
        } else{
            current = 1;
        }
     }
     return longest;
}


// export async function GET(req: NextRequest){
//     const githubToken = process.env.GITHUB_PAT;

//     const username = "gargiiiii18"
//     // const username = req.nextUrl.searchParams.get("username");
//     try {

//         const userData = await fetch(`https://api.github.com/users/${username}`, {
//             headers: {
//                 "Authorization": `Bearer ${githubToken}`,
//                 "Accept": "application/vnd.github+json"
//             } 
//         });

//         const userInfo = await userData.json();

//         // console.log(userInfo);

//         const userPfpUrl = userInfo.avatar_url;
//         const userName = userInfo.name;
//         const userLogin = userInfo.login;

//         const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
//             headers: {
//                 "Authorization": `Bearer ${githubToken}`,
//                 "Accept": "application/vnd.github+json"
//             }
//         });

//         const repoData = await res.json();

//         const repos2025 = await repoData.filter((repo: { pushed_at: string | Date; updated_at: string | Date; }) => (new Date(repo.pushed_at) > new Date('2025-01-01') && new Date(repo.pushed_at) <= new Date('2025-12-31')) || (new Date(repo.updated_at) >= new Date('2025-01-01') && new Date(repo.updated_at) <= new Date('2025-12-31')));


//         // const reposCreated2025 = await repoData.filter((repo: { created_at: string | Date; updated_at: string | Date; }) => (new Date(repo.created_at) >= new Date('2025-01-01') && new Date(repo.created_at) <= new Date('2025-12-31')));
//         const allCommitDates : string[] = [];
        
//         const topRepos2025 = await Promise.all(

//             repos2025.map(async (repo: GitHubRepo) => {
//                 const res = await fetch(`https://api.github.com/repos/${username}/${repo.name}/commits?author=${username}&since=2025-01-01T00:00:00Z&until=2025-12-31T23:59:59Z&per_page=1`,
//                     {
//                         headers: {
//                             "Authorization": `Bearer ${githubToken}`,
//                             "Accept": "application/vnd.github+json"
//                         },
//                     }
//                 );

//                 const commitsData : commitData[] = await res.json();
       
//                 // const commit = commitsData.
//                 // console.log(commitsData);
                

//                 commitsData.forEach(dataItem => {
//                     // console.log(dataItem.commit.author.date);
                    
//                     allCommitDates.push(dataItem.commit.author.date);
//                 });

//                 // console.log(allCommitDates);
                
//                 const total = res.headers.get("link") ? parseLinkHeaderForTotalCommits(res.headers.get("link")!) : commitsData.length;

//                 // allCommitDates.push(repo.)

//                 return { 
//                     name: repo.name,
//                     commits: total,
//                     description: repo.description
//                 }
//             })
//         )

//         // console.log(allCommitDates);
//         const formattedAllDates = allCommitDates.map(d => d.split("T")[0]);

//         // console.log(formattedAllDates);
        
//         // const uniqueDates = Array.from(new Set(formattedAllDates));
//         // uniqueDates.sort();

//         // console.log(uniqueDates);
        

//         //GRAPHQL PART TESTING
//         const userStats = await getUserStats("gargiiiii18", githubToken);

//         const totalCommits = topRepos2025.reduce((sum, repo) => sum + repo.commits, 0);

//         // console.log(repos2025);

//         const top5Repos2025 = topRepos2025.sort((a : topRepo, b : topRepo) => b.commits - a.commits).slice(0, 5);

//         return NextResponse.json({status: 200, message: "Data fetched", 
//             // repos2025: repos2025,
//             topRepos2025: topRepos2025,
//             top5Repos2025: top5Repos2025,
//             userPfpUrl: userPfpUrl,
//             userName: userName,
//             userLogin: userLogin,
//             totalCommits: totalCommits
//         });
        
//     } catch (error) {
//         console.log(error);
//     }
// }