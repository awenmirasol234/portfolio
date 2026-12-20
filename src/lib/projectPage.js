export function getProjectPagePath(slug) {
  return `/projects/${slug}/`;
}

export function getRelatedProjects(project, projectList) {
  return projectList.filter((item) => item.slug !== project?.slug);
}
