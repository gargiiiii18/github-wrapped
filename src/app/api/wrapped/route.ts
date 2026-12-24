import { NextRequest, NextResponse } from "next/server";
import { GitHubRepo, topRepo, commitData, contributionWeek, contributionDay, contributionsGraph } from "../../../../types/githubRepo";
import { QUERY_CONTRIBUTION_CALENDAR, QUERY_CONTRIBUTIONS, QUERY_PRS, QUERY_USERPROFILE } from "../../../../GraphQL/queries";

function getCurrentYearRange() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const start = `${currentYear}-01-01T00:00:00Z`;
  const end = `${currentYear}-12-31T23:59:59Z`;
  return { start, end, year: currentYear };
}

export async function fetchTop5Repos2025(username: string, githubToken: string | undefined, startDate: string, endDate: string){
    let totalStarsEarned = 0;
    
    const langMap: Record<string, number> = {};
    try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
            headers: {
                "Authorization": `Bearer ${githubToken}`,
                "Accept": "application/vnd.github+json"
            }
        });

        // if(!res.ok){
        //     throw new Error(error)
        // }

        const repoData = await res.json();

        const repos2025 = await repoData.filter((repo: { pushed_at: string | Date; updated_at: string | Date; }) => (new Date(repo.pushed_at) > new Date(startDate) && new Date(repo.pushed_at) <= new Date(endDate)) || (new Date(repo.updated_at) >= new Date(startDate) && new Date(repo.updated_at) <= new Date(endDate)));  

        // console.log(repos2025);
        

const topRepos2025 = await Promise.all(

            repos2025.map(async (repo: GitHubRepo) => {
                const commitsRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}/commits?author=${username}&since=${startDate}&until=${endDate}&per_page=1`,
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
                        if(lang === 'Jupyter Notebook') {
                           continue;
                        };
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

    if(!res.ok){
        const err = new Error("USER_NOT_FOUND");
        (err as any).code = 404;
        throw err;
    }

    const userData = await res.json();
    // console.log(userData);
    

    if(!userData || userData.data?.user == null){
        const err = new Error("USER_NOT_FOUND");
        (err as any).code = 404;
        throw err;
    }

    // console.log(JSON.stringify(userData, null, 2));
    return {
        userName: userData.data.user.name,
        userLogin: userData.data.user.login,
        userPfpUrl: userData.data.user.avatarUrl
    }
}

export async function fetchTotalContributions(username: string, githubToken: string | undefined, from: string, to: string) {
    
    try {

    const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_CONTRIBUTIONS,
            variables: {username, from, to},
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

export async function fetchPRData(username: string, githubToken: string | undefined, from: string, to: string) {
    try {
   const res = await fetch("https://api.github.com/graphql", {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${githubToken}`,
            "Accept": "application/vnd.github+json"    
        },
        body: JSON.stringify({
            query: QUERY_PRS,
            variables: {username, from, to},
        }),
    });

    const prData = await res.json();
    // console.log(JSON.stringify(prData, null, 2));

    const prsOpened = prData.data.user.prOpened.nodes.filter((pr: any) => {
        const created = new Date(pr.createdAt);
        return created > new Date(from) && created < new Date(to)
    }).length;

    const prsMerged = prData.data.user.prMerged.nodes.filter((pr: any) => {
        const merged = new Date(pr.mergedAt);
        return merged > new Date(from) && merged < new Date(to)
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

export async function getContributionsGraph(username: string, githubToken: string | undefined, from: string, to: string) : Promise<contributionsGraph>{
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
                from,
                to
            },
        }),
    });

    const contributionsGraphData = await res.json();
    // console.log(JSON.stringify(contributionsGraphData, null, 2));

    const calendar = contributionsGraphData.data.user.contributionsCollection.contributionCalendar;

    const contributionsGraph : contributionsGraph = {
        // totalContributions: calendar.totalCommitContributions,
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

export function flattenContributionGraph(contributionsGraph: contributionsGraph) : contributionDay[]{
    return contributionsGraph.weeks.flatMap(week => week.contributionDays);
}

export function getLongestStreak(contributionsGraph: contributionsGraph) {
    const days = flattenContributionGraph(contributionsGraph); 

    let currentStreak = 0;
    let longestStreak = 0;
    let maxContributions = 0;
    let highestContributionDay: number = 0;
    let highestContributionDate: string | null = null;

    let streakStart: string | null = null;
    let longestStreakStart: string | null = null;
    let longestStreakEnd: string | null = null;

    for(const day of days){
        if(day.contributionCount > maxContributions){
            maxContributions = day.contributionCount;
            highestContributionDay = day.weekday;
            highestContributionDate = day.date;
        }
        if(day.contributionCount > 0){
            if(currentStreak === 0){
                streakStart = day.date;
            }
            currentStreak++;

            if(currentStreak > longestStreak){
                longestStreak = currentStreak;
                longestStreakStart = streakStart;
                longestStreakEnd = day.date;
            }
        }
            else{
                currentStreak = 0;
                streakStart = null;
            }
    }

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const mostProductiveDay: string | null = (highestContributionDay!=null) ? daysOfWeek[highestContributionDay] : null;

    return {
        longestStreak,
        startDate: longestStreakStart,
        endDate: longestStreakEnd,
        highestContributionDate,
        mostProductiveDay
    }
}

export function parseLinkHeaderForTotalCommits(link: string) : Number{
    const match = link.match(/&page=(\d+)>; rel="last"/);
    return match ? parseInt(match[1]) : 1;
}


export async function GET(req: NextRequest) {
    try {
        const githubToken = process.env.GITHUB_PAT;
        const {searchParams} = new URL(req.url);
        
        const username = searchParams.get('user');

        if(!username){
            return NextResponse.json({error: "No username Provided"}, {status: 404});
        }
        
        const {start: from, end: to} = getCurrentYearRange();

        const userDetails = await fetchUserProfile(username, githubToken);

        const {userName, userLogin, userPfpUrl} =  userDetails;


        const {totalContributions} = await fetchTotalContributions(username, githubToken, from, to);
        const {top5Repos2025, totalStarsEarned, sortedLangMap} = await fetchTop5Repos2025(username, githubToken, from, to);
        const contributionsGraph = await getContributionsGraph(username, githubToken, from, to);
        const {longestStreak, startDate, endDate,  highestContributionDate,  mostProductiveDay} = contributionsGraph?.weeks.length ? getLongestStreak(contributionsGraph) : {longestStreak: 0, startDate: null, endDate: null};
        // const totalContributions = userStats.
        const {prsOpened, prsMerged, prsReview, prsReviewComments} = await fetchPRData(username, githubToken, from, to);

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
                contributionsGraph,
                streakStats: {
                    longestStreak,
                    startDate,
                    endDate,
                    highestContributionDate,
                    mostProductiveDay
                }

            });
    } catch (error: any) {
        console.log(error);
        if(error.message === "USER_NOT_FOUND"){
            return NextResponse.json({error: "User does not exist"}, {status: 404});
        }
        return NextResponse.json({error: "Failed to fetch user data"}, {status: 500});
    }
}



