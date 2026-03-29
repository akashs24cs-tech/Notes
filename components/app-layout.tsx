'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { ChatList, ChatListItem } from './chat-list'
import { ChatWindow } from './chat-window'
import { ChatInput } from './chat-input'
import { TopBar } from './top-bar'
import { Message } from './message-bubble'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const [messages, setMessages] = useState<Message[]>([])
  const [chats, setChats] = useState<ChatListItem[]>([
    {
      id: '1',
      title: 'Getting Started',
      lastMessage: 'Tell me about your project goals...',
      timestamp: new Date(Date.now() - 3600000),
    },
  ])
  const [activeChat, setActiveChat] = useState<string>('1')
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const sidebarRef = useRef<HTMLDivElement>(null)

  const currentChat = chats.find((chat) => chat.id === activeChat)

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Math.random().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const aiMessage: Message = {
      id: Math.random().toString(),
      role: 'assistant',
      content:
        'This is a demo response. In a real application, this would be powered by an AI model. How can I help you further?',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, aiMessage])
    setIsLoading(false)

    // Update last message in chat list
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat
          ? {
              ...chat,
              lastMessage: content.substring(0, 50),
              timestamp: new Date(),
            }
          : chat
      )
    )
  }

  const handleNewChat = () => {
    const newId = Math.random().toString()
    const newChat: ChatListItem = {
      id: newId,
      title: 'New conversation',
      lastMessage: 'Start typing to begin...',
      timestamp: new Date(),
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChat(newId)
    setMessages([])
  }

  const handleDeleteChat = (id: string) => {
    setChats((prev) => prev.filter((chat) => chat.id !== id))
    if (activeChat === id) {
      const remaining = chats.filter((chat) => chat.id !== id)
      setActiveChat(remaining[0]?.id || '')
      setMessages([])
    }
  }

  const handleSelectChat = (id: string) => {
    setActiveChat(id)
    setMessages([])
    // Close sidebar on mobile
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  // Close sidebar on mobile outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        window.innerWidth < 768 &&
        sidebarOpen
      ) {
        setSidebarOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [sidebarOpen])

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={cn(
          'absolute md:relative md:w-64 w-64 h-full bg-card z-40 transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <ChatList
          chats={chats}
          activeId={activeChat}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
        />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="absolute inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        <TopBar
          chatTitle={currentChat?.title || 'Notes AI'}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isSidebarOpen={sidebarOpen}
        />

        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          isEmpty={messages.length === 0}
        />

        <ChatInput onSend={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  )
}
