const SkillsSection = () => {
  const skills = [
    {
      category: "Security Tools",
      items: ["Kali Linux", "Metasploit", "Burp Suite", "Nmap", "Wireshark", "OWASP ZAP"]
    },
    {
      category: "Programming",
      items: ["Python", "JavaScript", "Bash", "PowerShell", "C++", "SQL"]
    },
    {
      category: "Frameworks",
      items: ["React", "Node.js", "Django", "Flask", "Express", "FastAPI"]
    },
    {
      category: "Security",
      items: ["OSINT", "Social Engineering", "Cryptography", "Forensics", "Reverse Engineering"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-mono font-bold text-primary mb-12 text-center border-b-2 border-primary pb-4">
          SKILLS.exec()
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div 
              key={index}
              className="bg-terminal-bg border border-terminal-border rounded-sm p-6 shadow-glow hover:shadow-glow-accent transition-all duration-300"
            >
              <div className="mb-4">
                <span className="text-accent font-mono text-sm">root@skills:</span>
                <span className="text-primary ml-2 font-mono">$</span>
                <span className="text-foreground ml-2 font-mono text-sm">ls {skillGroup.category.toLowerCase()}/</span>
              </div>
              
              <h3 className="text-xl font-mono font-bold text-primary mb-4 border-l-2 border-accent pl-3">
                {skillGroup.category}
              </h3>
              
              <div className="space-y-2">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="flex items-center text-foreground hover:text-primary transition-colors duration-200 font-mono text-sm"
                  >
                    <span className="text-accent mr-2">▶</span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Terminal command display */}
        <div className="mt-12 bg-code-bg border border-terminal-border rounded-sm p-4 max-w-2xl mx-auto">
          <div className="font-mono text-sm">
            <div className="flex items-center mb-2">
              <span className="text-accent">kali@skills</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-accent">~</span>
              <span className="text-primary ml-1">$</span>
              <span className="ml-2 text-foreground">echo "Continuous learning is the key to security excellence"</span>
            </div>
            <div className="text-primary">Continuous learning is the key to security excellence</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;