'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { conversations, Conversation, Patient } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | undefined>(conversations[0]);

  return (
    <Card className="h-[calc(100vh-8rem)]">
      <div className="grid h-full grid-cols-1 md:grid-cols-3">
        <div className="flex flex-col border-r">
          <CardHeader>
            <CardTitle>Mensajes</CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar conversaciones..." className="pl-8" />
            </div>
          </CardHeader>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-1 p-2">
              {conversations.map((convo) => (
                <button
                  key={convo.id}
                  onClick={() => setSelectedConversation(convo)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all hover:bg-accent',
                    selectedConversation?.id === convo.id && 'bg-accent'
                  )}
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={convo.patient.avatar} alt={convo.patient.name} data-ai-hint="person portrait"/>
                    <AvatarFallback>{convo.patient.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 truncate">
                    <div className="font-medium">{convo.patient.name}</div>
                    <p className="text-xs text-muted-foreground">
                      {convo.lastMessage}
                    </p>
                  </div>
                   {convo.unreadCount > 0 && <Badge>{convo.unreadCount}</Badge>}
                  <div className="text-xs text-muted-foreground">{convo.lastMessageTime}</div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
        <div className="flex flex-col md:col-span-2">
          {selectedConversation ? (
            <>
              <div className="flex items-center gap-3 border-b p-4">
                <Avatar className="h-10 w-10">
                   <AvatarImage src={selectedConversation.patient.avatar} alt={selectedConversation.patient.name} data-ai-hint="person portrait"/>
                  <AvatarFallback>{selectedConversation.patient.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="font-medium">{selectedConversation.patient.name}</div>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="flex flex-col gap-4">
                  {selectedConversation.messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-end gap-2',
                        message.isSender ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {!message.isSender && (
                         <Avatar className="h-8 w-8">
                            <AvatarImage src={selectedConversation.patient.avatar} alt={selectedConversation.patient.name} data-ai-hint="person portrait" />
                            <AvatarFallback>{selectedConversation.patient.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-xs rounded-lg p-3 text-sm md:max-w-md',
                          message.isSender
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                      >
                        {message.text}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="border-t p-4">
                <form className="relative">
                  <Input
                    placeholder="Escribe un mensaje..."
                    className="pr-12"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7"
                  >
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Enviar</span>
                  </Button>
                </form>
              </div>
            </>
          ) : (
             <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">Seleccione una conversación para empezar</p>
             </div>
          )}
        </div>
      </div>
    </Card>
  );
}
