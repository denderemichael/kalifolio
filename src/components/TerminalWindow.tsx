import { useState, useEffect } from "react";

interface TerminalWindowProps {
  title?: string;
  className?: string;
  children?: React.ReactNode;
}

const TerminalWindow = ({ title = "Terminal", className = "", children }: TerminalWindowProps) => {
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsTyping(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`bg-terminal-bg border border-terminal-border rounded-sm shadow-glow ${className}`}>
      {/* Terminal header */}
      <div className="flex items-center justify-between bg-secondary px-4 py-2 border-b border-terminal-border">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          </div>
          <span className="text-sm font-mono text-muted-foreground ml-4">{title}</span>
        </div>
      </div>
      
      {/* Terminal content */}
      <div className="p-4 font-mono text-sm min-h-[200px]">
        <div className="flex items-center mb-2">
          <span className="text-accent">kali@portfolio</span>
          <span className="text-muted-foreground">:</span>
          <span className="text-accent">~</span>
          <span className="text-primary ml-1">$</span>
          <span className="ml-2 text-foreground">
            {isTyping && (
              <span className="inline-block w-0 overflow-hidden whitespace-nowrap animate-typing">
                whoami && echo "Welcome to my portfolio"
              </span>
            )}
            {!isTyping && "whoami && echo \"Welcome to my portfolio\""}
          </span>
          {!isTyping && <span className="animate-terminal-cursor text-primary ml-1">|</span>}
        </div>
        
        {!isTyping && (
          <div className="space-y-1">
            <div className="text-primary">developer</div>
            <div className="text-primary">Welcome to my portfolio</div>
            <div className="flex items-center mt-4">
              <span className="text-accent">kali@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-accent">~</span>
              <span className="text-primary ml-1">$</span>
              <span className="animate-terminal-cursor text-primary ml-1">|</span>
            </div>
          </div>
        )}
        
        {children}
      </div>
    </div>
  );
};

export default TerminalWindow;