import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const quickMessages = [
    "What is EthOS?",
    "How to buy EthOS tokens?",
    "What are BOOST and reflections?",
    "EthOS contract address?"
  ];

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || disabled) return;
    
    onSendMessage(trimmedMessage);
    setMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const insertQuickMessage = (quickMessage: string) => {
    setMessage(quickMessage);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-slate-200 bg-white p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about EthOS, contract address, how to buy..."
            className="resize-none min-h-[44px] max-h-[120px]"
            maxLength={1000}
            disabled={disabled}
          />
          <div className="flex justify-between items-center mt-2 px-1">
            <span className="text-xs text-slate-500">
              {message.length}/1000
            </span>
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <span className="flex items-center">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-1"></div>
                EthOS Agent Online
              </span>
            </div>
          </div>
        </div>
        <Button
          type="submit"
          disabled={!message.trim() || disabled}
          className="w-12 h-12 rounded-xl"
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
      
      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 mt-3">
        {quickMessages.map((quickMessage) => (
          <Button
            key={quickMessage}
            variant="outline"
            size="sm"
            onClick={() => insertQuickMessage(quickMessage)}
            disabled={disabled}
            className="text-sm"
          >
            {quickMessage}
          </Button>
        ))}
      </div>
    </div>
  );
}