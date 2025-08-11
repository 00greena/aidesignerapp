'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Palette, 
  Layout, 
  Lightbulb, 
  Image,
  Sparkles,
  MessageSquare,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { useDesignChat } from '@/hooks/use-design-chat';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface DesignChatProps {
  projectId?: string;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export function DesignChat({ projectId, isCollapsed = false, onToggle }: DesignChatProps) {
  const [input, setInput] = useState('');
  const [quickAction, setQuickAction] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const {
    messages,
    append,
    isLoading,
    generateDesign,
    requestFeedback,
    explainConcept,
    hasDesignContext
  } = useDesignChat(projectId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    if (quickAction) {
      handleQuickAction(input);
    } else {
      append({ role: 'user', content: input });
    }
    
    setInput('');
    setQuickAction(null);
  };

  const handleQuickAction = (prompt: string) => {
    switch (quickAction) {
      case 'generate-palette':
        generateDesign(prompt, { type: 'color-palette' });
        break;
      case 'generate-layout':
        generateDesign(prompt, { type: 'layout' });
        break;
      case 'explain-concept':
        explainConcept(prompt);
        break;
      case 'request-feedback':
        requestFeedback(prompt);
        break;
      default:
        append({ role: 'user', content: prompt });
    }
  };

  const quickActions = [
    {
      id: 'generate-palette',
      icon: Palette,
      label: 'Generate Palette',
      prompt: 'Generate a color palette for...',
      color: 'bg-gradient-to-r from-pink-500 to-purple-600'
    },
    {
      id: 'generate-layout',
      icon: Layout,
      label: 'Create Layout',
      prompt: 'Create a layout for...',
      color: 'bg-gradient-to-r from-blue-500 to-indigo-600'
    },
    {
      id: 'explain-concept',
      icon: Lightbulb,
      label: 'Explain Concept',
      prompt: 'Explain the design concept of...',
      color: 'bg-gradient-to-r from-yellow-500 to-orange-600'
    },
    {
      id: 'request-feedback',
      icon: MessageSquare,
      label: 'Get Feedback',
      prompt: 'Review my design for...',
      color: 'bg-gradient-to-r from-green-500 to-teal-600'
    }
  ];

  if (isCollapsed) {
    return (
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 60 }}
        className="bg-white border-l border-gray-200 flex flex-col items-center py-4"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="mb-4"
        >
          <ChevronUp className="w-4 h-4" />
        </Button>
        <div className="flex flex-col gap-2">
          {quickActions.map((action) => (
            <Button
              key={action.id}
              variant="ghost"
              size="sm"
              onClick={() => {
                onToggle?.();
                setQuickAction(action.id);
              }}
              className="p-2"
              title={action.label}
            >
              <action.icon className="w-4 h-4" />
            </Button>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 400 }}
      className="bg-white border-l border-gray-200 flex flex-col h-full"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">DesignCraft AI</h3>
            <p className="text-xs text-gray-500">
              {hasDesignContext ? 'Context-aware assistant' : 'General assistant'}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onToggle}>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-gray-100">
        <p className="text-sm font-medium text-gray-700 mb-3">Quick Actions</p>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action) => (
            <Button
              key={action.id}
              variant="outline"
              size="sm"
              onClick={() => setQuickAction(action.id)}
              className={`justify-start p-2 h-auto ${
                quickAction === action.id ? 'ring-2 ring-purple-500' : ''
              }`}
            >
              <div className={`w-6 h-6 rounded ${action.color} flex items-center justify-center mr-2`}>
                <action.icon className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>
        {quickAction && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-2 bg-purple-50 rounded-lg"
          >
            <Badge variant="secondary" className="mb-2">
              {quickActions.find(a => a.id === quickAction)?.label}
            </Badge>
            <p className="text-xs text-gray-600">
              {quickActions.find(a => a.id === quickAction)?.prompt}
            </p>
          </motion.div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">
                Welcome to DesignCraft AI
              </h4>
              <p className="text-sm text-gray-500 mb-4">
                I'm here to help you create amazing designs. Ask me anything about:
              </p>
              <div className="space-y-1 text-xs text-gray-400">
                <p>• Color palettes and typography</p>
                <p>• Layout and composition</p>
                <p>• Design feedback and improvements</p>
                <p>• Design principles and trends</p>
              </div>
            </motion.div>
          )}
          
          {messages.map((message, index) => (
            <MessageBubble key={message.id || index} message={message} />
          ))}
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-gray-500"
            >
              <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white animate-pulse" />
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              quickAction 
                ? quickActions.find(a => a.id === quickAction)?.prompt || "Type your message..."
                : "Ask about design, colors, layouts..."
            }
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={!input.trim() || isLoading} size="sm">
            <Send className="w-4 h-4" />
          </Button>
        </form>
        {quickAction && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setQuickAction(null)}
            className="mt-2 w-full text-xs"
          >
            Cancel {quickActions.find(a => a.id === quickAction)?.label}
          </Button>
        )}
      </div>
    </motion.div>
  );
}

// Message Bubble Component
function MessageBubble({ message }: { message: any }) {
  const isUser = message.role === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>
        {!isUser && (
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">DesignCraft AI</span>
          </div>
        )}
        
        <Card className={`p-3 ${
          isUser 
            ? 'bg-purple-500 text-white border-purple-500' 
            : 'bg-gray-50 text-gray-900 border-gray-200'
        }`}>
          <div className="prose prose-sm max-w-none">
            {/* Handle different message parts */}
            {message.content && (
              <p className="whitespace-pre-wrap">{message.content}</p>
            )}
            
            {/* Handle tool invocations */}
            {message.toolInvocations?.map((tool: any, index: number) => (
              <ToolInvocationDisplay key={index} tool={tool} />
            ))}
          </div>
        </Card>
        
        <p className="text-xs text-gray-400 mt-1 px-1">
          {new Date(message.createdAt || Date.now()).toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  );
}

// Tool Invocation Display Component
function ToolInvocationDisplay({ tool }: { tool: any }) {
  const getToolIcon = (toolName: string) => {
    switch (toolName) {
      case 'generateColorPalette': return Palette;
      case 'generateLayout': return Layout;
      case 'analyzeDesign': return Image;
      default: return Lightbulb;
    }
  };

  const Icon = getToolIcon(tool.toolName);

  return (
    <div className="mt-3 p-3 bg-white/10 rounded-lg border border-white/20">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">
          {tool.toolName.replace(/([A-Z])/g, ' $1').replace(/^./, (str: string) => str.toUpperCase())}
        </span>
      </div>
      
      {tool.state === 'result' && tool.result && (
        <div className="text-sm">
          {typeof tool.result === 'object' ? (
            <pre className="text-xs overflow-x-auto">
              {JSON.stringify(tool.result, null, 2)}
            </pre>
          ) : (
            <p>{tool.result}</p>
          )}
        </div>
      )}
      
      {tool.state === 'loading' && (
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Processing...</span>
        </div>
      )}
    </div>
  );
}
