import type { TemplateElement } from "./element";

export interface TemplateModel {
  templateId: string;
  name: string;
  version: number;
  elements: TemplateElement[];
}
