import TerminalWindow from "./TerminalWindow";
import kaliTerminalImage from "@/assets/kali-terminal.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background terminal image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${kaliTerminalImage})` }}
      >
        <div className="absolute inset-0 bg-background/90"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-6xl">
        {/* Main Portfolio Title */}
        <h1 className="text-8xl md:text-9xl font-mono font-bold text-primary mb-8 animate-glow-pulse">
          PORTFOLIO
        </h1>
        
        {/* Terminal Window */}
        <div className="max-w-4xl mx-auto">
          <TerminalWindow title="kali-portfolio.terminal" />
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;