'use client';

import React, { useState } from 'react';
import { DesignCanvas } from '@/components/design/canvas/design-canvas';
import { DesignToolbar } from '@/components/design/toolbar/design-toolbar';
import { DesignChat } from '@/components/design/ai-chat/design-chat';
import { ProjectHeader } from '@/components/design/project-header';

interface DesignPageProps {
  params: { projectId: string };
}

export default function DesignPage({ params }: DesignPageProps) {
  const [isChatCollapsed, setIsChatCollapsed] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <ProjectHeader projectId={params.projectId} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Toolbar */}
        <DesignToolbar />
        
        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          <DesignCanvas projectId={params.projectId} />
        </div>
        
        {/* Right AI Chat Panel */}
        <DesignChat
          projectId={params.projectId}
          isCollapsed={isChatCollapsed}
          onToggle={() => setIsChatCollapsed(!isChatCollapsed)}
        />
      </div>
    </div>
  );
}
