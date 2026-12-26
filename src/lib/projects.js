const PROJECT_PATH_PATTERN = /^\/projects\/([^/]+)\/?$/;

export function getProjectPagePath(slug) {
  return `/projects/${slug}/`;
}

export function getRelatedProjects(project, projectList) {
  return projectList.filter((item) => item.slug !== project?.slug);
}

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
