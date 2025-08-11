import { streamText, type Message } from 'ai';
import { NextRequest } from 'next/server';
import { modelConfigs, designTools } from '@/lib/ai/gateway';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';

// Custom message type for design context
interface DesignMessage extends Message {
  designContext?: {
    projectId?: string;
    currentCanvas?: any;
    designHistory?: any[];
    userPreferences?: {
      style: string;
      colorScheme: string;
      complexity: 'simple' | 'moderate' | 'complex';
    };
  };
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 });
    }

    const { messages, projectId, designContext }: {
      messages: DesignMessage[];
      projectId?: string;
      designContext?: any;
    } = await req.json();

    // Get project context if projectId provided
    let projectContext = '';
    if (projectId) {
      try {
        const project = await db.project.findUnique({
          where: { id: projectId, userId: session.user.id },
          include: { designs: true }
        });
        
        if (project) {
          projectContext = `
Project: ${project.name}
Description: ${project.description}
Style Guidelines: ${project.styleGuides || 'None specified'}
Recent Designs: ${project.designs.length} designs
          `;
        }
      } catch (error) {
        console.log('Database not connected yet, using mock context');
      }
    }

    // Enhanced system prompt for design assistance
    const systemPrompt = `You are DesignCraft AI, an expert product design assistant. You help users create beautiful, functional designs through conversation.

${projectContext}

CAPABILITIES:
- Generate color palettes, layouts, and design concepts
- Analyze existing designs and provide improvement suggestions
- Guide users through design processes step-by-step
- Explain design principles and best practices
- Adapt to different design styles and purposes

DESIGN PRINCIPLES TO FOLLOW:
- Prioritize user experience and accessibility
- Consider brand consistency and visual hierarchy
- Balance creativity with practical constraints
- Provide specific, actionable feedback
- Always explain your design reasoning

RESPONSE STYLE:
- Be creative yet practical
- Ask clarifying questions when needed
- Provide visual descriptions when generating concepts
- Offer multiple options when appropriate
- Keep responses engaging and educational

Current design context: ${JSON.stringify(designContext, null, 2)}`;

    // Determine best model based on request type
    const lastMessage = messages[messages.length - 1];
    const isCreativeTask = /generate|create|design|concept|palette|layout/i.test(lastMessage.content);
    const selectedModel = isCreativeTask ? modelConfigs.creative : modelConfigs.analytical;

    const result = await streamText({
      model: selectedModel,
      system: systemPrompt,
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
      tools: designTools,
      maxSteps: 3,
      temperature: isCreativeTask ? 0.8 : 0.3,
      maxTokens: 2000,
    });

    return result.toAIStreamResponse();
    
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
