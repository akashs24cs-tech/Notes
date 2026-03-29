'use client'

import { MessageCircle, Settings, LogOut, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

interface TopBarProps {
  chatTitle?: string
  onOpenSettings?: () => void
  onLogout?: () => void
  onToggleSidebar?: () => void
  isSidebarOpen?: boolean
  hideMenuToggle?: boolean
}

export function TopBar({
  chatTitle = 'Notes AI',
  onOpenSettings,
  onLogout,
  onToggleSidebar,
  isSidebarOpen = true,
  hideMenuToggle = false,
}: TopBarProps) {
  return (
    <div className="border-b border-border bg-background">
      <div className="flex items-center justify-between h-14 px-4 md:px-6 max-w-full">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {!hideMenuToggle && (
            <button
              onClick={onToggleSidebar}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors md:hidden"
              title={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            >
              {isSidebarOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          )}
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 rounded-lg bg-primary/10 flex-shrink-0">
              <MessageCircle className="w-4 h-4 text-primary" />
            </div>
            <h1 className="font-semibold text-foreground truncate text-sm md:text-base">
              {chatTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-4 flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-lg hover:bg-muted"
                title="Menu"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onOpenSettings && (
                <>
                  <DropdownMenuItem
                    onClick={onOpenSettings}
                    className="cursor-pointer"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              {onLogout && (
                <DropdownMenuItem
                  onClick={onLogout}
                  className="text-destructive focus:text-destructive cursor-pointer"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
