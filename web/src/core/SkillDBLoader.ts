export interface SkillEntry {
  id: number;
  name: string;
  type: 'warrior' | 'rogue' | 'wizard';
  description: string;
  icon: string;
  loadoutItem?: string;
}

export class SkillDBLoader {
  private static cachedSkills: SkillEntry[] | null = null;

  public static async loadSkills(): Promise<SkillEntry[]> {
    if (this.cachedSkills) return this.cachedSkills;

    const urls = [
      '/game/skillDB.xml',
      '/expansion/game/skillDB.xml',
      '/expansion2/game/skillDB.xml',
      '/expansion3/game/skillDB.xml',
    ];

    const results: SkillEntry[] = [];
    const seenIds = new Set<number>();

    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const text = await res.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/xml');
        const skillNodes = doc.querySelectorAll('skill');

        skillNodes.forEach((node) => {
          const id = parseInt(node.getAttribute('id') || '-1', 10);
          if (id < 0 || seenIds.has(id)) return;

          const name = node.getAttribute('name') || '';
          const type = (node.getAttribute('type') || 'warrior') as 'warrior' | 'rogue' | 'wizard';
          const description = node.getAttribute('description') || '';
          const artNode = node.querySelector('art');
          const icon = artNode?.getAttribute('icon') || 'skills/skill_sword.png';
          const loadoutNode = node.querySelector('loadout');
          const loadoutItem = loadoutNode?.getAttribute('subtype') || undefined;

          seenIds.add(id);
          results.push({
            id,
            name,
            type,
            description,
            icon: icon.startsWith('/') ? icon : `/${icon}`,
            loadoutItem,
          });
        });
      } catch (e) {
        console.warn(`Could not load skills from ${url}:`, e);
      }
    }

    this.cachedSkills = results;
    return results;
  }
}
