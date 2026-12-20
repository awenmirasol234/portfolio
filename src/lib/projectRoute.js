const PROJECT_PATH_PATTERN = /^\/projects\/([^/]+)\/?$/;

export function getProjectSlugFromPath(pathname) {
  if (typeof pathname !== 'string') {
    return null;
  }

  const match = pathname.match(PROJECT_PATH_PATTERN);
  if (!match) {
    return null;
  }

  return match[1];
}
