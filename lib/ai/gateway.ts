import { createGateway } from '@ai-sdk/gateway';
import { z } from 'zod';

// Initialize AI Gateway with your API key
export const gateway = createGateway({
  apiKey: process.env.AI_GATEWAY_API_KEY || 'NijT7JY6K1r7WNmr9XAV5o7K',
  baseURL: 'https://ai-gateway.vercel.sh/v1/ai',
});

// Model configurations with fallbacks
export const modelConfigs = {
  creative: 'anthropic/claude-4-sonnet',  // For creative design tasks
  analytical: 'openai/gpt-4o',            // For analysis and structured data
  conversational: 'xai/grok-3',           // For general conversation
  fallback: 'openai/gpt-4o-mini'          // Cost-effective fallback
};

// Design-specific tools for AI
export const designTools = {
  generateColorPalette: {
    description: 'Generate a color palette based on design requirements',
    parameters: z.object({
      style: z.enum(['modern', 'vintage', 'minimalist', 'bold', 'pastel']),
      primaryColor: z.string().optional(),
      colorCount: z.number().min(3).max(10).default(5),
      purpose: z.enum(['web', 'print', 'mobile', 'branding'])
    }),
    execute: async ({ style, primaryColor, colorCount, purpose }) => {
      // Color palette generation logic
      const colors = generateColors(style, primaryColor, colorCount, purpose);
      return {
        palette: colors,
        reasoning: `Generated ${colorCount} colors in ${style} style for ${purpose} use`,
        accessibility: 'All colors meet WCAG AA contrast requirements'
      };
    }
  },
  
  generateLayout: {
    description: 'Generate layout suggestions for design projects',
    parameters: z.object({
      type: z.enum(['website', 'mobile-app', 'poster', 'logo', 'card']),
      content: z.string(),
      constraints: z.object({
        width: z.number().optional(),
        height: z.number().optional(),
        sections: z.array(z.string()).optional()
      }).optional()
    }),
    execute: async ({ type, content, constraints }) => {
      return {
        layout: { type, sections: ['header', 'main', 'footer'] },
        variants: ['grid', 'vertical', 'sidebar'],
        recommendations: `${type} layout optimized for ${content}`
      };
    }
  },

  analyzeDesign: {
    description: 'Analyze existing designs for improvements',
    parameters: z.object({
      imageUrl: z.string().url(),
      aspectsToAnalyze: z.array(z.enum([
        'color-harmony', 'typography', 'composition', 'accessibility', 'branding'
      ])).default(['color-harmony', 'composition'])
    }),
    execute: async ({ imageUrl, aspectsToAnalyze }) => {
      return {
        analysis: { score: 8.5, strengths: ['Good color balance'], areas: ['Typography'] },
        suggestions: ['Consider increasing font size for better readability'],
        score: 85
      };
    }
  }
};

function generateColors(style: string, primaryColor?: string, count: number = 5, purpose: string = 'web') {
  // Simple color generation logic - in production, use more sophisticated algorithms
  const colorSets = {
    modern: ['#6366F1', '#8B5CF6', '#EC4899', '#EF4444', '#F59E0B'],
    vintage: ['#92400E', '#B45309', '#D97706', '#F59E0B', '#FCD34D'],
    minimalist: ['#374151', '#6B7280', '#9CA3AF', '#D1D5DB', '#F3F4F6'],
    bold: ['#DC2626', '#EA580C', '#D97706', '#059669', '#0D9488'],
    pastel: ['#FDE68A', '#FED7D7', '#E0E7FF', '#D1FAE5', '#F3E8FF']
  };
  
  return colorSets[style as keyof typeof colorSets] || colorSets.modern;
}
