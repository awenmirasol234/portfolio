export function groupSkillsIntoRows(skillGroups, rowCount) {
  const flatSkills = [];
  for (let i = 0; i < skillGroups.length; i += 1) {
    const group = skillGroups[i];
    const items = group.items || [];
    for (let j = 0; j < items.length; j += 1) {
      flatSkills.push({
        ...items[j],
        category: group.category,
      });
    }
  }

  const rows = [];
  for (let r = 0; r < rowCount; r += 1) {
    rows.push([]);
  }

  for (let k = 0; k < flatSkills.length; k += 1) {
    rows[k % rowCount].push(flatSkills[k]);
  }

  return rows;
}
