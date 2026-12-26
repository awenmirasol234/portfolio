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

export function findProjectBySlug(projectList, slug) {
  if (!slug || !Array.isArray(projectList)) {
    return null;
  }

  for (let i = 0; i < projectList.length; i += 1) {
    if (projectList[i].slug === slug) {
      return projectList[i];
    }
  }

  return null;
}
