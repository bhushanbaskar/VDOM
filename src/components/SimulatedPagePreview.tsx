import React from "react";
import { SimulatedDOMNode } from "../types";
import { 
  Laptop, 
  Smartphone, 
  Info, 
  Layers 
} from "lucide-react";

interface SimulatedPagePreviewProps {
  nodes: Record<string, SimulatedDOMNode>;
  rootId: string;
  hoveredNodeId: string | null;
  selectedNodeId: string | null;
  onHoverNode: (id: string | null) => void;
  onSelectNode: (id: string) => void;
}

export const SimulatedPagePreview: React.FC<SimulatedPagePreviewProps> = ({
  nodes,
  rootId,
  hoveredNodeId,
  selectedNodeId,
  onHoverNode,
  onSelectNode,
}) => {
  // Recursively render simulated elements
  const renderElement = (id: string): React.ReactNode => {
    const node = nodes[id];
    if (!node) return null;

    const isHovered = hoveredNodeId === id;
    const isSelected = selectedNodeId === id;

    // Filter classes to avoid conflicts with our interactive visual indicators
    const combinedClasses = [
      ...node.classes,
      "transition-all duration-150 relative cursor-pointer",
      isHovered ? "ring-2 ring-blue-500 ring-offset-1 ring-offset-[#0A0A0B] z-20 shadow-[0_0_10px_rgba(59,130,246,0.3)]" : "",
      isSelected ? "ring-2 ring-blue-400 ring-offset-1 ring-offset-[#0A0A0B] z-30 shadow-[0_0_20px_rgba(59,130,246,0.4)]" : ""
    ].join(" ");

    // Map Tag Name to JSX
    const TagName = node.tagName.toLowerCase() as any;

    const isSelfClosing = [
      "img", "input", "br", "hr", "meta"
    ].includes(node.tagName.toLowerCase());

    const elementProps = {
      id: node.idAttribute || undefined,
      className: combinedClasses,
      onMouseEnter: (e: React.MouseEvent) => {
        e.stopPropagation();
        onHoverNode(id);
      },
      onMouseLeave: (e: React.MouseEvent) => {
        e.stopPropagation();
        onHoverNode(null);
      },
      onClick: (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        onSelectNode(id);
      },
      // Safely spread mock attributes
      ...Object.entries(node.attributes).reduce((acc, [key, val]) => {
        if (key !== "class" && key !== "style") {
          acc[key] = val;
        }
        return acc;
      }, {} as any)
    };

    // Render Component Boundary tags if available
    const hasBoundary = node.componentBoundary;

    const renderChildren = () => {
      if (node.children && node.children.length > 0) {
        return node.children.map((childId) => renderElement(childId));
      }
      return node.textContent || null;
    };

    return (
      <div key={id} className="relative group/boundary w-full">
        {/* Component Boundary Indicator Pill (shows on hover of boundaries) */}
        {hasBoundary && (
          <div className="absolute -top-3.5 left-2 bg-blue-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded shadow-sm z-30 pointer-events-none opacity-40 group-hover/boundary:opacity-100 transition-opacity flex items-center gap-1">
            <Layers className="w-2 h-2" />
            {hasBoundary} Component
          </div>
        )}
        
        {isSelfClosing ? (
          node.tagName.toLowerCase() === "input" ? (
            <input 
              {...elementProps} 
              defaultValue={node.attributes.value || ""} 
              readOnly 
            />
          ) : (
            <TagName {...elementProps} />
          )
        ) : (
          <TagName {...elementProps}>
            {renderChildren()}
          </TagName>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#18181B] border border-[#1F1F23] rounded-xl overflow-hidden shadow-2xl">
      {/* Device / Page Header */}
      <div className="bg-[#0F0F12] border-b border-[#1F1F23] px-4 py-2.5 flex items-center justify-between text-xs text-gray-400 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#EA4335]/80"></span>
          <span className="w-3 h-3 rounded-full bg-[#FBBC05]/80"></span>
          <span className="w-3 h-3 rounded-full bg-[#34A853]/80"></span>
          <span className="ml-2 text-gray-500">localhost:3000/preview</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#18181B] border border-[#2A2A2F] px-2.5 py-1 rounded text-gray-300">
            <Laptop className="w-3.5 h-3.5 text-blue-400" />
            <span>Simulated Chrome View</span>
          </div>
        </div>
      </div>

      {/* Simulated Viewport Canvas */}
      <div className="p-6 flex-1 overflow-y-auto flex items-center justify-center min-h-[400px] bg-[#0A0A0B]/50">
        {renderElement(rootId)}
      </div>

      {/* Mini Tips bar */}
      <div className="bg-[#0F0F12] px-3 py-2 border-t border-[#1F1F23] text-[10px] text-gray-400 flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 text-blue-400 shrink-0" />
        <span>Hover to highlight DOM nodes. Click to select and inspect styling overridden states instantly!</span>
      </div>
    </div>
  );
};
