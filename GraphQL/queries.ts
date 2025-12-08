export const QUERY_CONTRIBUTIONS = `
  query($username: String!){
    user(login: $username){
      contributionsCollection(
        from: "2025-01-01T00:00:00Z"
        to: "2025-12-31T23:59:59Z"
      ) {
        contributionCalendar {
          totalContributions
        }  
      }
    }
  }
`;

export const QUERY_USERPROFILE = `
query($username: String!) {
  user(login: $username) {
    name
    login
    avatarUrl
  }
}
`

export const QUERY_PRS = `
query($username: String!) {
  user(login: $username) {

    # PRs opened by the user in 2025
    prOpened: pullRequests(first: 100, orderBy: {field: CREATED_AT, direction: ASC}) {
      nodes {
        createdAt
      }
    }

    # PRs merged by the user in 2025
    prMerged: pullRequests(first: 100, states: MERGED, orderBy: {field: CREATED_AT, direction: ASC}) {
      nodes {
        mergedAt
      }
    }

    # PR reviews and comments in 2025
    contributionsCollection(
      from: "2025-01-01T00:00:00Z"
      to: "2025-12-31T23:59:59Z"
    ) {
      prReviewed: pullRequestReviewContributions {
        totalCount
      }
      prComments: pullRequestReviewContributions {
        totalCount
      }
    }
  }
}
`;

export const QUERY_CONTRIBUTION_CALENDAR = `
  query ContributionCalendar($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
              weekday
            }
          }
        }
      }
    }
  }
`;


