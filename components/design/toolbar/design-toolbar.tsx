'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  MousePointer, 
  Square, 
  Circle, 
  Type, 
  Image, 
  Palette,
  Move,
  RotateCw,
  Trash2
} from 'lucide-react';

export function DesignToolbar() {
  const tools = [
    { id: 'select', icon: MousePointer, label: 'Select', active: true },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'image', icon: Image, label: 'Image' },
    { id: 'color', icon: Palette, label: 'Color' },
  ];

  const actions = [
    { id: 'move', icon: Move, label: 'Move' },
    { id: 'rotate', icon: RotateCw, label: 'Rotate' },
    { id: 'delete', icon: Trash2, label: 'Delete' },
  ];

  return (
    <div className="w-16 bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* Tools */}
      <div className="p-2 space-y-2">
        {tools.map((tool) => (
          <Button
            key={tool.id}
            variant={tool.active ? "default" : "ghost"}
            size="sm"
            className="w-12 h-12 p-0"
            title={tool.label}
          >
            <tool.icon className="w-4 h-4" />
          </Button>
        ))}
      </div>

      {/* Divider */}
      <div className="mx-2 my-2 h-px bg-gray-300" />

      {/* Actions */}
      <div className="p-2 space-y-2">
        {actions.map((action) => (
          <Button
            key={action.id}
            variant="ghost"
            size="sm"
            className="w-12 h-12 p-0"
            title={action.label}
          >
            <action.icon className="w-4 h-4" />
          </Button>
        ))}
      </div>

      {/* Bottom spacer */}
      <div className="flex-1" />

      {/* AI Helper */}
      <div className="p-2 border-t border-gray-200">
        <Button
          variant="outline"
          size="sm"
          className="w-12 h-12 p-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none hover:opacity-80"
          title="AI Assistant"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
