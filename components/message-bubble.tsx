'use client'

import { format } from 'date-fns'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface MessageBubbleProps {
  message: Message
  isLoading?: boolean
}

export function MessageBubble({ message, isLoading }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn('flex gap-3 animate-in fade-in-50 slide-in-from-bottom-2', isUser && 'justify-end')}>
      {!isUser && (
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
          <span className="text-xs font-semibold text-primary">AI</span>
        </div>
      )}

      <div className={cn('max-w-xs lg:max-w-md', isUser && 'order-2')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground'
          )}
        >
          {isLoading ? (
            <div className="flex gap-1.5 py-1">
              <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-current opacity-60 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            message.content
          )}
        </div>

        <div
          className={cn(
            'flex items-center gap-2 mt-1.5 text-xs text-muted-foreground',
            isUser && 'justify-end'
          )}
        >
          <span>{format(message.timestamp, 'HH:mm')}</span>
          {!isUser && !isLoading && (
            <button
              onClick={handleCopy}
              className="hover:text-foreground transition-colors"
              title="Copy message"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
