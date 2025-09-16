const ProjectsSection = () => {
  const projects = [
    {
      title: "Network Scanner Pro",
      type: "Security Tool",
      description: "Advanced network reconnaissance tool with stealth scanning capabilities and vulnerability detection.",
      tech: ["Python", "Scapy", "Nmap", "SQLite"],
      status: "active"
    },
    {
      title: "Web App Pentesting Suite",
      type: "Security Framework", 
      description: "Comprehensive web application security testing framework with automated vulnerability scanning.",
      tech: ["JavaScript", "Node.js", "Puppeteer", "OWASP"],
      status: "completed"
    },
    {
      title: "Encrypted Communication Platform",
      type: "Secure Application",
      description: "End-to-end encrypted messaging platform with advanced cryptographic protocols.",
      tech: ["React", "WebRTC", "AES-256", "RSA"],
      status: "development"
    },
    {
      title: "Digital Forensics Toolkit",
      type: "Investigation Tool",
      description: "Forensic analysis toolkit for digital evidence collection and malware analysis.",
      tech: ["C++", "Python", "Volatility", "Yara"],
      status: "completed"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-primary";
      case "completed": return "text-accent";
      case "development": return "text-yellow-400";
      default: return "text-muted-foreground";
    }
  };

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-mono font-bold text-primary mb-12 text-center">
          ./PROJECTS
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-terminal-bg border border-terminal-border rounded-sm p-6 shadow-glow hover:shadow-glow-accent transition-all duration-300 group"
            >
              {/* Terminal header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-terminal-border">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 rounded-full bg-destructive"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{project.title.toLowerCase().replace(/\s+/g, '-')}.sh</span>
                </div>
                <span className={`text-xs font-mono px-2 py-1 rounded ${getStatusColor(project.status)} bg-secondary`}>
                  [{project.status.toUpperCase()}]
                </span>
              </div>
              
              {/* Project content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-mono font-bold text-primary group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm text-accent font-mono">{project.type}</p>
                </div>
                
                <p className="text-foreground leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-code-bg text-primary font-mono text-sm border border-terminal-border rounded hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Terminal command */}
                <div className="bg-code-bg p-3 rounded font-mono text-xs">
                  <div className="flex items-center">
                    <span className="text-accent">root@projects:</span>
                    <span className="text-primary ml-2">$</span>
                    <span className="text-foreground ml-2">./deploy {project.title.toLowerCase().replace(/\s+/g, '_')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-card border border-terminal-border rounded-sm p-6 max-w-2xl mx-auto shadow-glow">
            <div className="font-mono">
              <div className="text-accent mb-2">$ git log --oneline</div>
              <div className="text-sm space-y-1 text-muted-foreground">
                <div>feat: Added new security tools</div>
                <div>fix: Enhanced vulnerability detection</div>
                <div>docs: Updated project documentation</div>
                <div className="text-primary">More projects coming soon...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;