// Transparent octocat stickers for the site UI.
// Each spot shows a different set: 1 on the landing hero, 1 on the "YOU SHOWED UP"
// slide, 2 on "LANGUAGES YOU SPOKE", 2 on "YOUR TOP REPOS", 2 in the share section,
// 3 on loading screens. The full set stays on the downloadable card.
// Files in /public/octocats are copies of the /public images with the white
// background removed (see stripWhiteBackground in WrappedClient.tsx).
export const HERO_OCTOCAT = "/octocats/bouncercat.png";

// Standard octocat shown in the centre of the hero chip, loading screen and share section.
export const CENTER_OCTOCAT = "/octocats/octocat_original.png";

export const SHOWED_UP_OCTOCATS = ["/octocats/github-character.png"] as const;

export const LANGUAGES_OCTOCATS = [
  "/octocats/cherryontop-o-cat.png",
  "/octocats/dodgetocat_v2.png",
] as const;

export const REPOS_OCTOCATS = [
  "/octocats/octobiwan.png",
  "/octocats/spidertocat.png",
] as const;

export const SHARE_OCTOCATS = [
  "/octocats/pusheencat.png",
  "/octocats/okal-eltocat.png",
] as const;

export const LOADER_OCTOCATS = [
  "/octocats/cherryontop-o-cat.png",
  "/octocats/octobiwan.png",
  "/octocats/spidertocat.png",
] as const;
