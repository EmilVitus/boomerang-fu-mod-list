export const REPO_URL = "https://github.com/EmilVitus/boomerang-fu-mod-list";

export function newIssueUrl(title: string, body: string) {
  return `${REPO_URL}/issues/new?${new URLSearchParams({ title, body })}`;
}
