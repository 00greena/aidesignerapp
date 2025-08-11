'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Settings, Users, Share2 } from 'lucide-react';

interface ProjectHeaderProps {
  projectId: string;
}

export function ProjectHeader({ projectId }: ProjectHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
        <div className="w-px h-6 bg-gray-300" />
        <div>
          <h1 className="font-semibold text-gray-900">My Awesome Design</h1>
          <p className="text-sm text-gray-500">Last edited 2 minutes ago</p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Users className="w-4 h-4 mr-2" />
          Collaborate
        </Button>
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
