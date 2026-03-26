import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Code, Database, Zap, Brain, GitBranch, BarChart3, Cpu } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      title: "Multi-Agent Researcher",
      description: "CrewAI-powered research assistant that autonomously searches, synthesizes, and generates comprehensive reports on any topic.",
      icon: Brain,
      color: "from-blue-500 to-cyan-400",
      link: "#research"
    },
    {
      title: "Autonomous Code Reviewer",
      description: "LangGraph-based agent that performs automated code analysis, security audits, and logic reviews with intelligent feedback.",
      icon: Code,
      color: "from-purple-500 to-pink-400",
      link: "#reviewer"
    },
    {
      title: "Agentic RAG System",
      description: "LlamaIndex advanced retrieval system with intelligent routing that decides when to retrieve, reason, or ask for clarification.",
      icon: Database,
      color: "from-green-500 to-emerald-400",
      link: "#rag"
    },
    {
      title: "Self-Healing Pipeline",
      description: "AutoGen-powered data pipeline that detects quality issues, generates fixes, and validates solutions autonomously.",
      icon: Zap,
      color: "from-orange-500 to-red-400",
      link: "#pipeline"
    }
  ];

  const frameworks = [
    { name: "CrewAI", description: "Multi-agent orchestration framework", icon: Cpu },
    { name: "LangGraph", description: "Stateful agent workflow engine", icon: GitBranch },
    { name: "LlamaIndex", description: "Data indexing and retrieval", icon: BarChart3 },
    { name: "AutoGen", description: "Multi-agent conversation framework", icon: Brain }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">Agentic AI Universe</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#projects" className="text-foreground hover:text-primary transition-all duration-300">Projects</a>
            <a href="#frameworks" className="text-foreground hover:text-primary transition-all duration-300">Frameworks</a>
            <a href="#resources" className="text-foreground hover:text-primary transition-all duration-300">Resources</a>
            <Button className="gradient-accent text-white border-0">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`relative overflow-hidden py-20 md:py-32 transition-all duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455025586/PibnGKcnncuLSeaxmgxRHa/hero-ai-agents-Yi5QZHwVS9Lgj5TBpES9V9.webp"
            alt="AI Agents Network"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Welcome to the <span className="gradient-accent bg-clip-text text-transparent">Agentic AI Universe</span>
            </h1>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              A curated collection of world-class autonomous AI projects, frameworks, and resources. Build intelligent agents that perceive, decide, and act independently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-accent text-white border-0 hover-lift">
                Explore Projects <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="hover-lift">
                View on GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Four production-ready Agentic AI projects showcasing different frameworks and use cases
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {projects.map((project, idx) => {
              const IconComponent = project.icon;
              return (
                <Card 
                  key={idx}
                  className="p-8 hover-lift border-border/50 hover:border-accent/50 group"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} mb-6 flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-foreground/70 mb-6 leading-relaxed">{project.description}</p>
                  <a href={project.link} className="inline-flex items-center text-accent hover:text-accent/80 transition-all duration-300 font-semibold">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455025586/PibnGKcnncuLSeaxmgxRHa/projects-showcase-Yi5QZHwVS9Lgj5TBpES9V9.webp"
              alt="Projects Showcase"
              className="w-full max-w-4xl mx-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Frameworks Section */}
      <section id="frameworks" className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Supported Frameworks</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Built on top of industry-leading Agentic AI frameworks
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {frameworks.map((fw, idx) => {
              const IconComponent = fw.icon;
              return (
                <Card key={idx} className="p-6 text-center hover-lift border-border/50 hover:border-primary/50">
                  <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{fw.name}</h3>
                  <p className="text-sm text-foreground/70">{fw.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What is Agentic AI Section */}
      <section id="resources" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">What is Agentic AI?</h2>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                Agentic AI refers to artificial intelligence systems that can perceive their environment, make autonomous decisions, and take actions to achieve specific goals. Unlike traditional AI models that simply respond to prompts, Agentic AI systems can plan, use tools, collaborate with other agents, and adapt their strategies.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Autonomous Decision Making</h4>
                    <p className="text-foreground/70">Agents evaluate situations and make decisions without constant human guidance</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Tool Integration</h4>
                    <p className="text-foreground/70">Agents can use external tools and APIs to accomplish complex tasks</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Multi-Agent Collaboration</h4>
                    <p className="text-foreground/70">Multiple agents can work together to solve complex problems</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 gradient-accent rounded-2xl opacity-10 blur-3xl"></div>
              <Card className="relative p-8 border-border/50">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Perception</h4>
                      <p className="text-sm text-foreground/70">Understand and analyze the environment</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Decision</h4>
                      <p className="text-sm text-foreground/70">Make intelligent choices based on data</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center flex-shrink-0">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Action</h4>
                      <p className="text-sm text-foreground/70">Execute tasks to achieve goals</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary/10 to-accent/10 border-t border-border">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Ready to Build Autonomous AI?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Explore our projects, learn from the implementations, and start building your own Agentic AI systems today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gradient-accent text-white border-0 hover-lift">
              View GitHub Repository <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="hover-lift">
              Read Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">Agentic AI Universe</h4>
              <p className="text-sm text-foreground/70">A curated collection of world-class Agentic AI projects and resources.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Projects</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary transition-all duration-300">Multi-Agent Researcher</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Code Reviewer</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">RAG System</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Data Pipeline</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary transition-all duration-300">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Frameworks</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Papers</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary transition-all duration-300">GitHub</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary transition-all duration-300">Discord</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-foreground/70">© 2026 Agentic AI Universe. Built with ❤️ by Manus AI.</p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm text-foreground/70">
              <a href="#" className="hover:text-primary transition-all duration-300">Privacy</a>
              <a href="#" className="hover:text-primary transition-all duration-300">Terms</a>
              <a href="#" className="hover:text-primary transition-all duration-300">License</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
