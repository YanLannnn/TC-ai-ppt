export interface AestheticStyle {
  id: string;
  name: string;
  colors: string[];
  titleFont: string;
  bodyFont: string;
  sourceFileCount: number;
  createdAt: string;
  layoutTags?: string[];
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  isSharedToTeam?: boolean;
  sharedBy?: string;
}

export interface UploadedStyleFile {
  id: string;
  name: string;
  type: "pptx" | "pdf";
  size: string;
}

export interface ParsedStyleResult {
  colors: string[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  titleFont: string;
  bodyFont: string;
  layoutTags: string[];
}
