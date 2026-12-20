import { getProjectImages } from '../data/projects.js';

const DEFAULT_DESCRIPTION_LENGTH = 160;

export function getProjectPagePath(slug) {
  return `/projects/${slug}/`;
}

export function getRelatedProjects(project, projectList) {
  return projectList.filter((item) => item.slug !== project?.slug);
}

export function getProjectImageUrls(project, siteUrl = '') {
  return getProjectImages(project).map((src) => `${siteUrl}${src}`);
}

export function truncateDescription(text, maxLength = DEFAULT_DESCRIPTION_LENGTH) {
  if (!text || text.length <= maxLength) {
    return text || '';
  }

  const sliced = text.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > 0) {
    return `${sliced.slice(0, lastSpace)}...`;
  }

  return `${sliced}...`;
}

export function getProjectMetaDescription(project, maxLength = DEFAULT_DESCRIPTION_LENGTH) {
  return truncateDescription(project?.description || '', maxLength);
}
