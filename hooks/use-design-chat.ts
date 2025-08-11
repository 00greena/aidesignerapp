import { useChat } from 'ai/react';
import { useCallback } from 'react';

export function useDesignChat(projectId?: string) {
  const chat = useChat({
    api: '/api/ai/chat',
    body: {
      projectId,
      designContext: {
        projectId,
      }
    },
    onFinish: useCallback((message) => {
      // Auto-save important design decisions
      if (message.toolInvocations?.length > 0) {
        console.log('Tool invocations completed:', message.toolInvocations);
      }
    }, []),
  });

  // Enhanced methods for design-specific interactions
  const generateDesign = useCallback((prompt: string, options?: {
    type: 'color-palette' | 'layout' | 'concept';
    style?: string;
  }) => {
    const enhancedPrompt = `Generate a ${options?.type || 'design concept'} for: ${prompt}
    ${options?.style ? `Style: ${options.style}` : ''}
    
    Please provide specific visual details and rationale for your design choices.`;
    
    chat.append({
      role: 'user',
      content: enhancedPrompt
    });
  }, [chat]);

  const requestFeedback = useCallback((designDescription: string, imageUrl?: string) => {
    const prompt = `Please analyze this design and provide constructive feedback:
    
    ${designDescription}
    ${imageUrl ? `Image: ${imageUrl}` : ''}
    
    Focus on: composition, color harmony, typography, user experience, and brand alignment.`;
    
    chat.append({
      role: 'user',
      content: prompt
    });
  }, [chat]);

  const explainConcept = useCallback((concept: string) => {
    const prompt = `Explain the design concept of "${concept}" and how I can apply it to my current project. Include practical examples and best practices.`;
    
    chat.append({
      role: 'user',
      content: prompt
    });
  }, [chat]);

  return {
    ...chat,
    // Enhanced methods
    generateDesign,
    requestFeedback,
    explainConcept,
    // Computed properties
    isGenerating: chat.isLoading,
    hasDesignContext: Boolean(projectId)
  };
}
