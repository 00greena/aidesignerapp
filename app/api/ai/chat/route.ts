import { streamText, type Message } from 'ai';
import { NextRequest } from 'next/server';
import { modelConfigs, designTools, AI_GATEWAY_API_KEY } from '@/lib/ai/gateway';
import { getServerSession } from 'next-auth';
import NextAuth from '@/lib/auth';
import { db } from '@/lib/db';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(NextAuth);
    if (!session?.user) {
      return new Response('Unauthorized', { status: 401 });
    }

    const { messages, projectId, designContext }: {
      messages: Message[];
      projectId?: string;
      designContext?: any;
    } = await req.json();

    // Enhanced system prompt for design assistance
    const systemPrompt = `You are DesignCraft AI, an expert product design assistant. You help users create beautiful, functional designs through conversation.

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
- Keep responses engaging and educational`;

    // Determine best model based on request type
    const lastMessage = messages[messages.length - 1];
    const isCreativeTask = /generate|create|design|concept|palette|layout/i.test(lastMessage.content);
    const selectedModel = isCreativeTask ? modelConfigs.creative : modelConfigs.analytical;

    const result = streamText({
      model: selectedModel,
      system: systemPrompt,
      messages,
      tools: designTools,
      maxSteps: 3,
      temperature: isCreativeTask ? 0.8 : 0.3,
      maxTokens: 2000,
    });

    return result.toDataStreamResponse();
    
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
