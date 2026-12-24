export const QUERY_CONTRIBUTIONS = `
  query($username: String!, $from: DateTime!, $to: DateTime!){
    user(login: $username){
      contributionsCollection(
        from: $from
        to: $to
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
query($username: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $username) {

    # PRs opened by the user
    prOpened: pullRequests(first: 100, orderBy: {field: CREATED_AT, direction: ASC}) {
      nodes {
        createdAt
      }
    }

    # PRs merged by the user
    prMerged: pullRequests(first: 100, states: MERGED, orderBy: {field: CREATED_AT, direction: ASC}) {
      nodes {
        mergedAt
      }
    }

    # PR reviews and comments
    contributionsCollection(
      from: $from
      to: $to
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


