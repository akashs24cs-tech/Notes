'use client'

import { ScrollArea } from '@/components/ui/scroll-area'
import { MessageBubble, Message } from './message-bubble'
import { cn } from '@/lib/utils'

interface ChatWindowProps {
  messages: Message[]
  isLoading?: boolean
  isEmpty?: boolean
}

export function ChatWindow({ messages, isLoading = false, isEmpty = false }: ChatWindowProps) {
  return (
    <ScrollArea className="flex-1 w-full">
      <div className="flex flex-col h-full">
        {isEmpty ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center max-w-md">
              <div className="mb-4 flex justify-center">
                <div className="p-4 rounded-2xl bg-primary/5">
                  <svg
                    className="w-12 h-12 text-primary/40"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Start a conversation</h3>
              <p className="text-muted-foreground text-sm">
                Ask me anything or describe what you'd like to work on.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 p-4 md:p-6 space-y-4 flex flex-col justify-end max-w-2xl mx-auto w-full">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && (
              <MessageBubble
                message={{
                  id: 'loading',
                  role: 'assistant',
                  content: '',
                  timestamp: new Date(),
                }}
                isLoading={true}
              />
            )}
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
