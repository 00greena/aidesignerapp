'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, RotateCcw, Download, Share } from 'lucide-react';

interface DesignCanvasProps {
  projectId: string;
}

export function DesignCanvas({ projectId }: DesignCanvasProps) {
  return (
    <div className="flex-1 bg-gray-100 relative overflow-hidden">
      {/* Canvas Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="font-semibold text-gray-900">Canvas</h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>100%</span>
            <span>•</span>
            <span>1920 × 1080</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ZoomOut className="w-4 h-4 mr-1" />
            Zoom Out
          </Button>
          <Button variant="outline" size="sm">
            <ZoomIn className="w-4 h-4 mr-1" />
            Zoom In
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-1" />
            Reset
          </Button>
          <div className="w-px h-6 bg-gray-300 mx-2" />
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
          <Button size="sm">
            <Share className="w-4 h-4 mr-1" />
            Share
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 w-full max-w-4xl h-full max-h-[600px] relative">
          {/* Canvas Content */}
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-600 mb-2">Start Creating</h3>
              <p className="text-sm text-gray-500">
                Use the AI chat to generate designs or drag tools from the toolbar
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
