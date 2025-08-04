import { Bot } from "lucide-react";
import ethosLogo from "@assets/ethos flag_1754314700667.jpg";

export default function LoadingMessage() {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
        <img 
          src={ethosLogo} 
          alt="EthOS Agent" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="bg-white rounded-2xl rounded-tl-md p-4 max-w-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <span className="text-slate-500 text-sm">EthOS Agent is thinking...</span>
        </div>
      </div>
    </div>
  );
}