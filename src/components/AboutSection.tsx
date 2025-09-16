const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-mono font-bold text-primary mb-8 border-l-4 border-primary pl-4">
              ABOUT_ME
            </h2>
            <div className="space-y-6 text-lg text-foreground">
              <p className="leading-relaxed">
                <span className="text-accent font-mono">$&gt;</span> Passionate cybersecurity enthusiast and developer with expertise in 
                penetration testing, ethical hacking, and secure application development.
              </p>
              <p className="leading-relaxed">
                <span className="text-accent font-mono">$&gt;</span> Experienced in various security frameworks, vulnerability assessment, 
                and building robust defense mechanisms against modern threats.
              </p>
              <p className="leading-relaxed">
                <span className="text-accent font-mono">$&gt;</span> Always exploring the latest security tools and techniques to stay 
                ahead in the ever-evolving cybersecurity landscape.
              </p>
            </div>
          </div>
          
          <div className="bg-card border border-terminal-border rounded-sm p-6 shadow-glow">
            <div className="flex items-center mb-4">
              <span className="text-accent font-mono">user@about:</span>
              <span className="text-primary ml-2">$</span>
              <span className="text-foreground ml-2">cat profile.json</span>
            </div>
            <div className="bg-code-bg p-4 rounded font-mono text-sm">
              <div className="text-muted-foreground">{`{`}</div>
              <div className="ml-4">
                <div className="text-accent">"name":</div>
                <div className="text-primary ml-2">"Security Developer",</div>
              </div>
              <div className="ml-4">
                <div className="text-accent">"role":</div>
                <div className="text-primary ml-2">"Penetration Tester",</div>
              </div>
              <div className="ml-4">
                <div className="text-accent">"location":</div>
                <div className="text-primary ml-2">"Cyberspace",</div>
              </div>
              <div className="ml-4">
                <div className="text-accent">"status":</div>
                <div className="text-primary ml-2">"Always Learning"</div>
              </div>
              <div className="text-muted-foreground">{`}`}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;