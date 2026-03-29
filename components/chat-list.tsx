'use client'

import { format } from 'date-fns'
import { MessageCircle, Plus, Trash2, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export interface ChatListItem {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
}

interface ChatListProps {
  chats: ChatListItem[]
  activeId?: string
  onSelectChat: (id: string) => void
  onNewChat: () => void
  onDeleteChat?: (id: string) => void
}

export function ChatList({
  chats,
  activeId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
}: ChatListProps) {
  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className="p-4 border-b border-border">
        <Button
          onClick={onNewChat}
          className="w-full gap-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {chats.length === 0 ? (
            <div className="text-center py-8 px-4">
              <p className="text-sm text-muted-foreground">No conversations yet</p>
            </div>
          ) : (
            chats.map((chat) => (
              <div
                key={chat.id}
                className={cn(
                  'group rounded-lg p-3 cursor-pointer transition-colors relative',
                  activeId === chat.id
                    ? 'bg-primary/10 text-foreground'
                    : 'hover:bg-muted text-foreground/80'
                )}
              >
                <button
                  onClick={() => onSelectChat(chat.id)}
                  className="text-left w-full"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{chat.title}</p>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {chat.lastMessage}
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-1.5">
                        {format(chat.timestamp, 'MMM d, HH:mm')}
                      </p>
                    </div>
                  </div>
                </button>

                {onDeleteChat && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        className="absolute right-2 top-3 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteChat(chat.id)
                        }}
                        className="text-destructive focus:text-destructive cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete chat
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
