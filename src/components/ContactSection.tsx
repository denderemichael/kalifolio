const ContactSection = () => {
  const contactMethods = [
    {
      method: "Email",
      command: "sendmail",
      value: "denderemichael@gmail.com",
      description: "Professional inquiries and collaboration"
    },
    {
      method: "LinkedIn",
      command: "connect",
      value: "https://www.linkedin.com/in/michael-dendere-a3283a335",
      description: "Professional networking and opportunities"
    },
    {
      method: "GitHub",
      command: "git clone",
      value: "http://github.com/denderemichael",
      description: "Open source projects and contributions"
    },
    {
      method: "Phone",
      command: "call",
      value: "+263 771 152 151",
      description: "Reach out for Any questions or collaborations"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-mono font-bold text-primary mb-12 text-center">
          CONTACT.init()
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact methods */}
          <div className="space-y-6">
            {contactMethods.map((contact, index) => (
              <div 
                key={index}
                className="bg-terminal-bg border border-terminal-border rounded-sm p-4 shadow-glow hover:shadow-glow-accent transition-all duration-300 group"
              >
                <div className="flex items-center mb-2">
                  <span className="text-accent font-mono text-sm">root@contact:</span>
                  <span className="text-primary ml-2 font-mono">$</span>
                  <span className="text-foreground ml-2 font-mono text-sm">{contact.command}</span>
                </div>
                
                <div className="ml-4 space-y-2">
                  <div className="flex items-center">
                    <span className="text-primary font-mono font-bold">{contact.method}:</span>
                    <span className="text-accent ml-2 font-mono group-hover:text-primary transition-colors">
                      {contact.value}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{contact.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Terminal window with contact form */}
          <div className="bg-terminal-bg border border-terminal-border rounded-sm shadow-glow">
            <div className="flex items-center justify-between bg-secondary px-4 py-2 border-b border-terminal-border">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                </div>
                <span className="text-sm font-mono text-muted-foreground ml-4">contact-form.sh</span>
              </div>
            </div>
            
            <div className="p-6 font-mono">
              <div className="space-y-4">
                <div className="flex items-center mb-4">
                  <span className="text-accent">kali@contact:</span>
                  <span className="text-primary ml-2">$</span>
                  <span className="text-foreground ml-2">./send_message</span>
                </div>
                
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-accent mb-1">→ Initializing secure connection...</div>
                    <div className="text-primary">✓ Connection established</div>
                  </div>
                  
                  <div>
                    <div className="text-accent mb-1">→ Validating encryption protocols...</div>
                    <div className="text-primary">✓ End-to-end encryption enabled</div>
                  </div>
                  
                  <div>
                    <div className="text-accent mb-1">→ Ready to receive secure messages</div>
                    <div className="text-primary">✓ All systems operational</div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-code-bg border border-terminal-border rounded">
                    <div className="text-muted-foreground mb-2"># Message ready for transmission</div>
                    <div className="text-foreground">
                      Feel free to reach out for cybersecurity projects,<br />
                      security consultations, or professional collaboration.
                    </div>
                  </div>
                  
                  <div className="flex items-center mt-4">
                    <span className="text-accent">kali@contact:</span>
                    <span className="text-primary ml-2">$</span>
                    <span className="animate-terminal-cursor text-primary ml-2">|</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-terminal-bg border border-terminal-border rounded-sm p-4 inline-block shadow-glow">
            <div className="font-mono text-sm">
              <span className="text-accent">root@portfolio:</span>
              <span className="text-primary ml-2">$</span>
              <span className="text-foreground ml-2">echo "Thanks for visiting my portfolio"</span>
            </div>
            <div className="text-primary font-mono text-sm mt-2">
              Thanks for visiting my portfolio
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;