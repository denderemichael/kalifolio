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
                <span className="text-accent font-mono">$&gt;</span>I am an Uncommon.org student passionate about building secure, innovative web solutions. 
            Bridging the gap between development and cybersecurity.
              </p>
              <p className="leading-relaxed">
                <span className="text-accent font-mono">$&gt;</span> Leveraging my expertise in UI/UX design, digital marketing, and cybersecurity principles, I develop web solutions that balance aesthetic appeal, robust functionality, and secure user experiences to protect both data and user trust.
              </p>
              <p className="leading-relaxed">
                <span className="text-accent font-mono">$&gt;</span> When I'm not coding, I actively explore emerging web technologies, contribute to open-source projects, and deepen my understanding of UI/UX design principles to continuously elevate the quality and security of my development work.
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
                <div className="text-primary ml-2">"Michael Dendere",</div>
              </div>
              <div className="ml-4">
                <div className="text-accent">"role":</div>
                <div className="text-primary ml-2">"Full Stack Developer & Cybersecurity Enthusiast",</div>
              </div>
              <div className="ml-4">
                <div className="text-accent">"location":</div>
                <div className="text-primary ml-2">"Uncommon.Org",</div>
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