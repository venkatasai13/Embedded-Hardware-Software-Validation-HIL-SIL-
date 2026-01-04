
export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  language?: string;
  children?: FileNode[];
  path: string;
}

export interface ProjectTemplate {
  name: string;
  description: string;
  structure: FileNode[];
}
