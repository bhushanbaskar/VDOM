export interface CSSStyleDeclarationMock {
  name: string;
  value: string;
  applied: boolean;
  source: string; // e.g., 'inline', 'tailwind', '.btn-active', 'agent'
  reason?: string; // e.g., 'Overridden by higher specificity', 'Ignored (parent is not display: flex)'
}

export interface SimulatedDOMNode {
  id: string;
  tagName: string;
  idAttribute: string;
  classes: string[];
  attributes: Record<string, string>;
  children: string[]; // Child node IDs
  parentId: string | null;
  textContent?: string;
  styles: CSSStyleDeclarationMock[];
  computedStyles: Record<string, string>;
  componentBoundary?: string | null; // Name of component boundary if any (e.g., "ProductCard")
  isSelfClosing?: boolean;
}

export interface CanvasNode {
  id: string;
  x: number;
  y: number;
  isExpanded: boolean;
  width: number;
  height: number;
}

export interface ExtensionFile {
  name: string;
  language: string;
  content: string;
  description: string;
}

export interface SimulatedPage {
  id: string;
  name: string;
  description: string;
  html: string;
  nodes: Record<string, SimulatedDOMNode>;
  rootId: string;
}
