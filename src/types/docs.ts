export type DocsCardTone =
  | 'neutral'
  | 'indigo'
  | 'blue'
  | 'sky'
  | 'amber'
  | 'rose'
  | 'emerald';

export interface DocsCardItem {
  badge?: string;
  title: string;
  description?: string;
  bullets?: string[];
  tone?: DocsCardTone;
}

export interface DocsListItem {
  title?: string;
  text: string;
}

export interface DocsShortcutItem {
  action: string;
  keys: string;
}

export interface DocsTagItem {
  label: string;
  tone?: DocsCardTone;
}

export type DocsBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'subheading';
      text: string;
    }
  | {
      type: 'cards';
      columns?: 2 | 3 | 4;
      items: DocsCardItem[];
    }
  | {
      type: 'list';
      ordered?: boolean;
      numberedBadges?: boolean;
      items: DocsListItem[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'callout';
      title?: string;
      items: DocsListItem[];
    }
  | {
      type: 'shortcuts';
      items: DocsShortcutItem[];
    }
  | {
      type: 'tags';
      items: DocsTagItem[];
    };

export interface DocsSection {
  id: string;
  number: number;
  title: string;
  blocks: DocsBlock[];
}

export interface DocsMeta {
  badge: string;
  title: string;
  subtitle: string;
  fileName: string;
}
