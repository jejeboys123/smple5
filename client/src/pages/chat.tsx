import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Article, Message } from "@shared/schema";
import ArticlePanel from "@/components/chat/ArticlePanel";
import ChatMessage from "@/components/chat/ChatMessage";
import ChatInput from "@/components/chat/ChatInput";
import LoadingMessage from "@/components/chat/LoadingMessage";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Bot, RotateCcw, Newspaper, X } from "lucide-react";
import ethosLogo from "@assets/ethos flag_1754314700667.jpg";

export default function Chat() {
  const [sessionId, setSessionId] = useState<string>("");
  const [showArticlePanel, setShowArticlePanel] = useState(true);
  const [isMobileArticleOpen, setIsMobileArticleOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Initialize session
  useEffect(() => {
    const initSession = async () => {
      try {
        const response = await apiRequest("POST", "/api/chat/new-session");
        const data = await response.json();
        setSessionId(data.sessionId);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to initialize chat session",
          variant: "destructive",
        });
      }
    };
    initSession();
  }, [toast]);

  // Fetch article
  const { data: article, isLoading: articleLoading } = useQuery<Article>({
    queryKey: ["/api/article"],
    enabled: true,
  });

  // Fetch messages
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/chat", sessionId],
    enabled: !!sessionId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", `/api/chat/${sessionId}/message`, {
        content,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", sessionId] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Gagal mengirim pesan",
        variant: "destructive",
      });
    },
  });

  // Reset conversation mutation
  const resetConversationMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/chat/${sessionId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", sessionId] });
      toast({
        title: "Percakapan Direset",
        description: "Percakapan Anda telah dibersihkan",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Gagal mereset percakapan",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate(content);
  };

  const handleResetConversation = () => {
    if (window.confirm("Apakah Anda yakin ingin mereset percakapan?")) {
      resetConversationMutation.mutate();
    }
  };

  const toggleArticlePanel = () => {
    if (window.innerWidth >= 1024) {
      setShowArticlePanel(!showArticlePanel);
    } else {
      setIsMobileArticleOpen(true);
    }
  };

  if (articleLoading || !sessionId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-lg overflow-hidden animate-pulse">
            <img 
              src={ethosLogo} 
              alt="EthOS Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-slate-600">Loading EthOS Agent...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
            <img 
              src={ethosLogo} 
              alt="EthOS Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-800">EthOS Agent</h1>
            <p className="text-sm text-slate-500">
              Discussing: <span className="font-medium">{article?.title || "Loading..."}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleArticlePanel}
            title="Toggle Panel Artikel"
          >
            <Newspaper className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleResetConversation}
            disabled={resetConversationMutation.isPending}
            title="Reset Percakapan"
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Article Panel */}
        {showArticlePanel && (
          <ArticlePanel 
            article={article} 
            className="hidden lg:block w-80 border-r border-slate-200" 
          />
        )}

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col bg-slate-50">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Welcome Message */}
            <ChatMessage
              role="assistant"
              content={`Hello! I'm EthOS Agent ready to discuss the article "${article?.title}". Feel free to ask anything about EthOS, $EOS and $AIR tokens, BOOST system, or other gamification mechanics.`}
              timestamp={new Date()}
            />

            {/* Conversation Messages */}
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role as "user" | "assistant"}
                content={message.content}
                timestamp={message.timestamp}
              />
            ))}

            {/* Loading Message */}
            {sendMessageMutation.isPending && <LoadingMessage />}
          </div>

          {/* Chat Input */}
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={sendMessageMutation.isPending}
          />
        </main>
      </div>

      {/* Mobile Article Overlay */}
      {isMobileArticleOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Referensi Artikel</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileArticleOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="p-4 overflow-y-auto" style={{ height: "calc(100vh - 80px)" }}>
              {article && <ArticlePanel article={article} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
