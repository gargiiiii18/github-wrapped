export type GitHubRepo = {
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  private: boolean;
  owner: {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    gravatar_id: string;
    url: string;
    html_url: string;
    followers_url: string;
    following_url: string;
    gists_url: string;
    starred_url: string;
    subscriptions_url: string;
    organizations_url: string;
    repos_url: string;
    events_url: string;
    received_events_url: string;
    type: string;
    site_admin: boolean;
    user_view_type?: string;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  forks_url: string;
  keys_url: string;
  collaborators_url: string;
  teams_url: string;
  hooks_url: string;
  issue_events_url: string;
  events_url: string;
  assignees_url: string;
  branches_url: string;
  tags_url: string;
  blobs_url: string;
  git_tags_url: string;
  git_refs_url: string;
  trees_url: string;
  statuses_url: string;
  languages_url: string;
  stargazers_url: string;
  contributors_url: string;
  subscribers_url: string;
  subscription_url: string;
  commits_url: string;
  git_commits_url: string;
  comments_url: string;
  issue_comment_url: string;
  contents_url: string;
  compare_url: string;
  merges_url: string;
  archive_url: string;
  downloads_url: string;
  issues_url: string;
  pulls_url: string;
  milestones_url: string;
  notifications_url: string;
  labels_url: string;
  releases_url: string;
  deployments_url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  git_url: string;
  ssh_url: string;
  clone_url: string;
  svn_url: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  has_issues: boolean;
  has_projects: boolean;
  has_downloads: boolean;
  has_wiki: boolean;
  has_pages: boolean;
  has_discussions: boolean;
  forks_count: number;
  mirror_url: string | null;
  archived: boolean;
  disabled: boolean;
  open_issues_count: number;
  license: {
    key: string;
    name: string;
    spdx_id: string;
    url: string | null;
    node_id: string;
  } | null;
  allow_forking: boolean;
  is_template: boolean;
  web_commit_signoff_required: boolean;
  topics: string[];
  visibility: string;
  forks: number;
  open_issues: number;
  watchers: number;
  default_branch: string;
  permissions: {
    admin: boolean;
    maintain: boolean;
    push: boolean;
    triage: boolean;
    pull: boolean;
  };
};


export type topRepo = {
    name: string;
    commits: number;
    stars: number;
    description: string | null;
}

export interface GitHubUser {
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  user_view_type: string;
  site_admin: boolean;
}

export type commitData = {
  sha: string;
  node_id: string;

  commit: {
    author: {
      name: string;
      email: string;
      date: string;
    };
    committer: {
      name: string;
      email: string;
      date: string;
    };
    message: string;
    tree: {
      sha: string;
      url: string;
    };
    url: string;
    comment_count: number;
    verification: {
      verified: boolean;
      reason: string;
      signature: string | null;
      payload: string | null;
      verified_at: string | null;
    };
  };

  url: string;
  html_url: string;
  comments_url: string;

  author: GitHubUser | null;
  committer: GitHubUser | null;

  parents: Array<{
    sha: string;
    url: string;
    html_url: string;
  }>;  
}

export type langStat = {
  lang: string,
  percent: number
}

export type apiData = {
    totalContributions: number;
    longestStreak: number;
    top5Repos2025 : topRepo[];
    totalStarsEarned : number;
    prData : {
      prsOpened: number;
      prsMerged: number;
      prsReview: number;
      prsReviewComments: number;
    };
    userPfpUrl: string;
    userName: string | null;
    userLogin: string;
    langMap: langStat[];
    contributionsGraph: contributionsGraph;
    streakStats: {
      longestStreak: number;
      startDate: string | null;
      endDate: string | null;
      highestContributionDate: string | null;
      mostProductiveDay: string | null;
  };
}

export type finalWrappedType = {
  userName: string | null;
  userLogin: string;
  userPfpUrl: string;
  totalContributions: number;
  top5Repos: topRepo[];
  langMap: langStat[];
  totalStarsEarned: number;
  prStats: {
      prsOpened: number;
      prsMerged: number;
      prsReview: number;
      prsReviewComments: number;
  };
  contributionsGraph: contributionsGraph;
  streakStats: {
      longestStreak: number;
      startDate: string | null;
      endDate: string | null;
      mostProductiveDay: string | null;
  };
}

export type contributionDay = {
  date: string;
  contributionCount: number;
  color: string;
  weekday: number;
}

export type contributionWeek = {
  contributionDays: contributionDay[];
}

export type contributionsGraph = {
  // totalContributions: number;
  weeks: contributionWeek[];
}

