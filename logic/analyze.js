export function calculateAccountAge(createdAt) {
  const createdDate = new Date(createdAt);
  const now = new Date();

  const diffMs = now - createdDate;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const years = Math.floor(diffDays / 365);
  const months = Math.floor((diffDays % 365) / 30);

  return { years, months };
}

export function extractLanguages(repos) {
  const langMap = {};

  for (let repo of repos) {
    const lang = repo.language;
    if (!lang) continue;

    langMap[lang] = (langMap[lang] || 0) + 1;
  }

  return langMap;
}

export function findPrimaryLanguage(langMap) {
  let primary = null;
  let max = 0;

  for (let lang in langMap) {
    if (langMap[lang] > max) {
      max = langMap[lang];
      primary = lang;
    }
  }

  return primary;
}

export function isRecentlyActive(repos, days = 30) {
  if (repos.length === 0) return false;

  let latest = new Date(0);

  for (let repo of repos) {
    const updated = new Date(repo.updated_at);
    if (updated > latest) latest = updated;
  }

  const now = new Date();
  const diffDays = (now - latest) / (1000 * 60 * 60 * 24);

  return diffDays <= days;
}

export function buildDeveloperDNA(user, repos) {
  const age = calculateAccountAge(user.created_at);
  const langMap = extractLanguages(repos);
  const primaryLang = findPrimaryLanguage(langMap);
  const active = isRecentlyActive(repos);

  return {
    accountAge: age,
    primaryLanguage: primaryLang || "Not enough data",
    publicRepos: user.public_repos,
    recentlyActive: active,
    languageMap: langMap,
  };
}
