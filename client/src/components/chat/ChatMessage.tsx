import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import ethosLogo from "@assets/ethos flag_1754314700667.jpg";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp: Date | string;
}

export default function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isUser = role === "user";
  
  const formatTime = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (!dateObj || isNaN(dateObj.getTime())) {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={cn(
      "flex items-start space-x-3",
      isUser && "justify-end"
    )}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
          <img 
            src={ethosLogo} 
            alt="EthOS Agent" 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className={cn(
        "rounded-2xl p-4 max-w-2xl shadow-sm",
        isUser ? (
          "bg-blue-600 text-white rounded-tr-md"
        ) : (
          "bg-white border border-slate-200 rounded-tl-md"
        )
      )}>
        <div className={cn(
          "whitespace-pre-wrap",
          isUser ? "text-white" : "text-slate-800"
        )}>
          {content}
        </div>
        <div className={cn(
          "text-xs mt-2",
          isUser ? "text-blue-100" : "text-slate-500"
        )}>
          {formatTime(timestamp)}
        </div>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="text-white text-sm" />
        </div>
      )}
    </div>
  );
}