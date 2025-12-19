
export enum ResourceType {
  LINK = 'link',
  PDF = 'pdf',
  IMAGE = 'image',
  TEXT = 'text',
  WEBLOC = 'webloc',
  VIDEO = 'video'
}

export interface Resource {
  title: string;
  url?: string;
  description?: string;
  type: ResourceType;
  tags?: string[];
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  subsections: {
    title: string;
    resources: Resource[];
  }[];
}

export interface KeyConcept {
  role: string;
  concept: string;
  color: string;
}
