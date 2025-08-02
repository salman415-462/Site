import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Mail,
  Github,
  Linkedin,
  Download,
  Terminal,
  Code,
  TestTube,
  Zap,
  Shield,
  Cpu,
  Database,
  Globe,
  CheckCircle,
  GraduationCap,
  Award,
  ExternalLink,
  FileText,
  Menu,
  X
} from "lucide-react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [visibleSections, setVisibleSections] = useState<string[]>([])
  const [typedText, setTypedText] = useState("")
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  
  const texts = [
    "Welcome to Muhammad Salman's Portfolio",
    "QA Automation Engineer",
    "Testing beyond expectations, automation beyond limits."
  ]

  // Typing effect
  useEffect(() => {
    if (currentTextIndex < texts.length) {
      const currentText = texts[currentTextIndex]
      if (typedText.length < currentText.length) {
        const timer = setTimeout(() => {
          setTypedText(currentText.slice(0, typedText.length + 1))
        }, 100)
        return () => clearTimeout(timer)
      } else {
        const timer = setTimeout(() => {
          setCurrentTextIndex(currentTextIndex + 1)
          setTypedText("")
        }, 2000)
        return () => clearTimeout(timer)
      }
    }
  }, [typedText, currentTextIndex, texts])

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => [...prev, entry.target.id])
          }
        })
      },
      { threshold: 0.1 }
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const skills = {
    "Testing Tools": [
      { name: "Selenium", level: 95 },
      { name: "Pytest", level: 90 },
      { name: "Postman", level: 85 },
      { name: "JMeter", level: 80 }
    ],
    "Languages": [
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 75 },
      { name: "SQL", level: 85 },
      { name: "Bash/Shell", level: 70 }
    ],
    "DevOps & Tools": [
      { name: "Git", level: 88 },
      { name: "Jenkins", level: 75 },
      { name: "Docker", level: 70 },
      { name: "Jira", level: 85 }
    ]
  }

  const projects = [
    {
      title: "E-commerce Automation Suite",
      description: "Comprehensive automated testing framework for e-commerce platform covering user registration, product search, cart operations, and checkout processes. Reduced manual testing time by 80%.",
      technologies: ["Selenium", "Python", "Pytest", "CI/CD"],
      icon: Globe,
      links: [
        { type: "github", url: "#" },
        { type: "demo", url: "#" }
      ]
    },
    {
      title: "API Testing Framework",
      description: "RESTful API testing framework with comprehensive test coverage including authentication, data validation, error handling, and performance testing.",
      technologies: ["Postman", "Newman", "Python", "REST"],
      icon: Database,
      links: [
        { type: "github", url: "#" },
        { type: "docs", url: "#" }
      ]
    },
    {
      title: "Cross-Browser Test Dashboard",
      description: "Real-time test execution dashboard with cross-browser compatibility testing. Integrated reporting system with detailed test analytics.",
      technologies: ["Selenium Grid", "Docker", "Allure", "Jenkins"],
      icon: Cpu,
      links: [
        { type: "github", url: "#" },
        { type: "dashboard", url: "#" }
      ]
    },
    {
      title: "Mobile App Testing Suite",
      description: "Mobile application testing framework for iOS and Android platforms using Appium. Covers functional, UI, and performance testing.",
      technologies: ["Appium", "Python", "Pytest", "BrowserStack"],
      icon: TestTube,
      links: [
        { type: "github", url: "#" },
        { type: "video", url: "#" }
      ]
    }
  ]

  const certifications = [
    {
      title: "Google Cybersecurity Certificate",
      issuer: "Google Career Certificates",
      year: "2024",
      description: "Security testing, vulnerability assessment, and cybersecurity fundamentals",
      icon: Shield
    },
    {
      title: "Selenium WebDriver Bootcamp",
      issuer: "Udemy",
      year: "2023",
      description: "Advanced Selenium automation, Page Object Model, and framework development",
      icon: Code
    },
    {
      title: "Git and CI/CD Fundamentals",
      issuer: "GitLab Learn",
      year: "2023",
      description: "Version control, continuous integration, and deployment automation",
      icon: Zap
    },
    {
      title: "Python Testing with Pytest",
      issuer: "Test Automation University",
      year: "2023",
      description: "Advanced Python testing frameworks, fixtures, and test organization",
      icon: TestTube
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Terminal className="h-6 w-6 text-primary" />
              <span className="font-mono text-lg font-semibold">muhammad_salman@portfolio:~$</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection("home")} className="text-sm hover:text-primary transition-colors">./home</button>
              <button onClick={() => scrollToSection("about")} className="text-sm hover:text-primary transition-colors">./about</button>
              <button onClick={() => scrollToSection("skills")} className="text-sm hover:text-primary transition-colors">./skills</button>
              <button onClick={() => scrollToSection("projects")} className="text-sm hover:text-primary transition-colors">./projects</button>
              <button onClick={() => scrollToSection("certifications")} className="text-sm hover:text-primary transition-colors">./certs</button>
              <button onClick={() => scrollToSection("contact")} className="text-sm hover:text-primary transition-colors">./contact</button>
              <ThemeToggle />
            </div>

            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-sm border-t border-border">
            <div className="px-4 py-2 space-y-2">
              <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 hover:text-primary transition-colors">./home</button>
              <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 hover:text-primary transition-colors">./about</button>
              <button onClick={() => scrollToSection("skills")} className="block w-full text-left py-2 hover:text-primary transition-colors">./skills</button>
              <button onClick={() => scrollToSection("projects")} className="block w-full text-left py-2 hover:text-primary transition-colors">./projects</button>
              <button onClick={() => scrollToSection("certifications")} className="block w-full text-left py-2 hover:text-primary transition-colors">./certs</button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left py-2 hover:text-primary transition-colors">./contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative cyber-grid">
        <div className="hero-glow absolute inset-0 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <Card className="terminal-window neon-border">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500 hover:shadow-red-500/50"></div>
              <div className="terminal-dot bg-yellow-500 hover:shadow-yellow-500/50"></div>
              <div className="terminal-dot bg-green-500 hover:shadow-green-500/50"></div>
              <span className="text-muted-foreground text-sm ml-4 font-mono">muhammad_salman@qa-portfolio ~ % </span>
            </div>
            <CardContent className="terminal-content text-left space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">whoami</span>
                </div>
                <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                  Muhammad Salman
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">cat</span>
                  <span className="text-yellow-400">./role.txt</span>
                </div>
                <div className="text-xl md:text-3xl text-foreground font-semibold">
                  <span className="text-green-400">QA Automation Engineer</span> | 
                  <span className="text-blue-400"> Python</span> + 
                  <span className="text-purple-400"> Selenium</span> + 
                  <span className="text-orange-400"> Pytest</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">echo</span>
                  <span className="text-yellow-400">"$MISSION"</span>
                </div>
                <div className="text-lg md:text-xl text-yellow-400 italic font-mono border-l-4 border-yellow-400 pl-4">
                  "{currentTextIndex < texts.length ? typedText : texts[texts.length - 1]}"
                  <span className="animate-pulse text-green-400">█</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">ls</span>
                  <span className="text-yellow-400">--skills</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <Badge variant="outline" className="neon-border border-green-400 text-green-400">Test Automation</Badge>
                  <Badge variant="outline" className="neon-border border-blue-400 text-blue-400">Selenium</Badge>
                  <Badge variant="outline" className="neon-border border-purple-400 text-purple-400">Python</Badge>
                  <Badge variant="outline" className="neon-border border-orange-400 text-orange-400">CI/CD</Badge>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <Button 
                  onClick={() => scrollToSection("contact")}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-bold text-lg px-8 py-3 rounded-lg shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Hire Me Now
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection("projects")}
                  className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white font-bold text-lg px-8 py-3 rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  <Code className="mr-2 h-5 w-5" />
                  View Projects
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.open('#', '_blank')}
                  className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-bold text-lg px-8 py-3 rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${visibleSections.includes("about") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">about_me.py - Running...</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-4">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">python3 about_me.py</span>
              </div>
              
              <Card className="bg-muted/50 border-l-4 border-l-green-500">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold text-green-500 mb-4">About Muhammad Salman</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Passionate QA Automation Engineer with expertise in building robust testing frameworks and ensuring software quality. 
                    I specialize in creating automated test suites that catch bugs before they reach production, saving time and resources.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    My analytical thinking and problem-solving skills enable me to identify edge cases and potential failures that manual testing might miss. 
                    I believe in the philosophy that good testing is not just about finding bugs, but preventing them.
                  </p>
                  <div className="mt-6">
                    <span className="text-yellow-500 font-semibold">Key Strengths:</span>
                    <ul className="list-none mt-2 space-y-1">
                      <li className="text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Test Automation Framework Design
                      </li>
                      <li className="text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Cross-browser & Cross-platform Testing
                      </li>
                      <li className="text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        API Testing & Performance Testing
                      </li>
                      <li className="text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        CI/CD Integration & Test Reporting
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
              
              <div className="mt-4 text-green-500">
                Process completed successfully. Exit code: 0
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 ${visibleSections.includes("skills") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">skills_inventory.log</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-6">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">ls -la skills/</span>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(skills).map(([category, skillList]) => (
                  <Card key={category} className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-yellow-500 text-lg font-semibold flex items-center gap-2">
                        <TestTube className="h-5 w-5" />
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {skillList.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-2">
                            <span>{skill.name}</span>
                            <span className="text-green-500">{skill.level}%</span>
                          </div>
                          <Progress 
                            value={visibleSections.includes("skills") ? skill.level : 0} 
                            className="h-2"
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Methodologies */}
              <Card className="bg-muted/50 mt-6">
                <CardHeader>
                  <CardTitle className="text-yellow-500 text-lg font-semibold flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Methodologies & Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["Agile Testing", "TDD/BDD", "Manual Testing", "Regression Testing", 
                      "API Testing", "Performance Testing", "CI/CD Integration", "Test Reporting"].map((method) => (
                      <Badge key={method} variant="secondary" className="justify-center p-3">
                        {method}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <div className="mt-6 text-green-500">
                Skills scan completed. All systems operational.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 ${visibleSections.includes("projects") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-7xl mx-auto px-4">
          <Card className="terminal-window neon-border">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500 hover:shadow-red-500/50"></div>
              <div className="terminal-dot bg-yellow-500 hover:shadow-yellow-500/50"></div>
              <div className="terminal-dot bg-green-500 hover:shadow-green-500/50"></div>
              <span className="text-muted-foreground text-sm ml-4 font-mono">project_showcase.log</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">find</span>
                  <span className="text-yellow-400">./projects</span>
                  <span className="text-green-400">-name</span>
                  <span className="text-purple-400">"*.automation"</span>
                </div>
                <div className="text-green-400 font-mono">Found {projects.length} automation projects...</div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                  <Card key={index} className="project-card bg-gradient-to-br from-muted/50 to-muted/30 border-2 border-transparent hover:border-primary/50 transition-all duration-500">
                    <CardHeader className="relative">
                      <div className="absolute -top-2 -right-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                          <project.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-2xl bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent font-bold pr-12">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {project.description}
                      </p>
                      
                      <div className="space-y-3">
                        <div className="text-xs text-green-400 font-mono">Technologies:</div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge 
                              key={tech} 
                              variant="outline" 
                              className={`text-xs font-semibold border-2 transition-all duration-300 hover:scale-105 ${
                                techIndex % 4 === 0 ? 'border-green-400 text-green-400 hover:bg-green-400/10' :
                                techIndex % 4 === 1 ? 'border-blue-400 text-blue-400 hover:bg-blue-400/10' :
                                techIndex % 4 === 2 ? 'border-purple-400 text-purple-400 hover:bg-purple-400/10' :
                                'border-orange-400 text-orange-400 hover:bg-orange-400/10'
                              }`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-3 pt-4 border-t border-border/50">
                        <div className="text-xs text-blue-400 font-mono">Quick Actions:</div>
                        <div className="flex flex-wrap gap-3">
                          {project.links.map((link, linkIndex) => (
                            <Button
                              key={linkIndex}
                              variant="outline"
                              size="sm"
                              className={`font-mono text-xs border-2 transition-all duration-300 hover:scale-105 ${
                                link.type === "github" ? 'border-purple-500 text-purple-400 hover:bg-purple-500/10' :
                                link.type === "demo" ? 'border-blue-500 text-blue-400 hover:bg-blue-500/10' :
                                link.type === "docs" ? 'border-green-500 text-green-400 hover:bg-green-500/10' :
                                'border-orange-500 text-orange-400 hover:bg-orange-500/10'
                              }`}
                            >
                              {link.type === "github" && <Github className="mr-1 h-3 w-3" />}
                              {link.type === "demo" && <ExternalLink className="mr-1 h-3 w-3" />}
                              {link.type === "docs" && <FileText className="mr-1 h-3 w-3" />}
                              {link.type === "dashboard" && <Cpu className="mr-1 h-3 w-3" />}
                              {link.type === "video" && <ExternalLink className="mr-1 h-3 w-3" />}
                              {link.type.charAt(0).toUpperCase() + link.type.slice(1)}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-muted/30 rounded-lg border-l-4 border-green-400">
                <div className="text-green-400 font-mono text-sm">
                  ✓ Project scan completed successfully
                </div>
                <div className="text-muted-foreground text-xs mt-1">
                  Found {projects.length} automation test suites | Coverage: 100% | Status: All systems operational
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`py-20 ${visibleSections.includes("certifications") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">certifications.list</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-6">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">cat certifications.list | grep -i "verified"</span>
              </div>
              
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <Card key={index} className="bg-muted/50 flex items-center gap-6 p-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <cert.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-yellow-500 text-xl font-semibold">{cert.title}</h3>
                      <p className="text-muted-foreground">{cert.issuer} • {cert.year}</p>
                      <p className="text-sm text-muted-foreground mt-1">{cert.description}</p>
                    </div>
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  </Card>
                ))}
              </div>
              
              <div className="mt-6 text-green-500">
                Verification complete. All certifications active and verified.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 ${visibleSections.includes("education") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">education_history.edu</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-6">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">head -n 10 education_history.edu</span>
              </div>
              
              <div className="space-y-6">
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-yellow-500 text-xl font-semibold">Bachelor of Science in Computer Science</h3>
                        <p className="text-muted-foreground">University of Engineering & Technology • 2020-2024</p>
                      </div>
                    </div>
                    <div className="ml-16">
                      <p className="text-muted-foreground mb-2">
                        <strong className="text-foreground">Relevant Coursework:</strong> Software Engineering, Database Systems, 
                        Data Structures & Algorithms, Software Testing & Quality Assurance
                      </p>
                      <p className="text-muted-foreground">
                        <strong className="text-foreground">Key Projects:</strong> Developed automated testing frameworks for academic projects, 
                        implemented CI/CD pipelines for student applications
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <Award className="h-6 w-6 text-black" />
                      </div>
                      <div>
                        <h3 className="text-yellow-500 text-xl font-semibold">QA Automation Specialist Program</h3>
                        <p className="text-muted-foreground">SDET Academy • 2023</p>
                      </div>
                    </div>
                    <div className="ml-16">
                      <p className="text-muted-foreground mb-2">
                        <strong className="text-foreground">Focus Areas:</strong> Test Automation Architecture, API Testing, 
                        Performance Testing, Mobile Testing, DevOps for QA
                      </p>
                      <p className="text-muted-foreground">
                        <strong className="text-foreground">Capstone Project:</strong> Built comprehensive automation framework 
                        for e-commerce platform with 95% test coverage
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-6 text-green-500">
                Education records retrieved successfully.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${visibleSections.includes("contact") ? "fade-in" : "opacity-0"} relative cyber-grid`}>
        <div className="hero-glow absolute inset-0 pointer-events-none opacity-30"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Card className="terminal-window neon-border">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500 hover:shadow-red-500/50"></div>
              <div className="terminal-dot bg-yellow-500 hover:shadow-yellow-500/50"></div>
              <div className="terminal-dot bg-green-500 hover:shadow-green-500/50"></div>
              <span className="text-muted-foreground text-sm ml-4 font-mono">contact_interface.sh</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-primary font-bold">➜</span>
                  <span className="text-primary">~</span>
                  <span className="text-blue-400">init</span>
                  <span className="text-yellow-400">--contact-protocol</span>
                </div>
                <div className="text-green-400 font-mono text-lg">🚀 Ready to collaborate? Let's connect!</div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="space-y-6">
                  <div className="text-center lg:text-left">
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                      Let's Build Something Amazing
                    </h3>
                    <p className="text-muted-foreground">
                      Looking for a QA automation expert? Drop me a message and let's discuss your testing needs.
                    </p>
                  </div>
                  
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-green-400 text-sm font-mono">
                        <span>$</span>
                        <span>read</span>
                        <span className="text-yellow-400">-p</span>
                        <span className="text-blue-400">"Enter your name: "</span>
                        <span className="text-purple-400">name</span>
                      </label>
                      <Input 
                        placeholder="Your Name" 
                        required 
                        className="bg-muted/50 border-2 border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300 font-mono"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-green-400 text-sm font-mono">
                        <span>$</span>
                        <span>read</span>
                        <span className="text-yellow-400">-p</span>
                        <span className="text-blue-400">"Enter your email: "</span>
                        <span className="text-purple-400">email</span>
                      </label>
                      <Input 
                        type="email" 
                        placeholder="your.email@company.com" 
                        required 
                        className="bg-muted/50 border-2 border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300 font-mono"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-green-400 text-sm font-mono">
                        <span>$</span>
                        <span>cat</span>
                        <span className="text-yellow-400">&gt;</span>
                        <span className="text-blue-400">message.txt</span>
                        <span className="text-purple-400">&lt;&lt;EOF</span>
                      </label>
                      <Textarea 
                        rows={6} 
                        placeholder="Tell me about your project, testing requirements, or just say hello!" 
                        required 
                        className="bg-muted/50 border-2 border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300 font-mono resize-none"
                      />
                    </div>
                    
                    <div className="flex gap-4">
                      <Button 
                        type="submit" 
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-bold text-lg py-3 rounded-lg shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                      >
                        <Mail className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>
                      <Button 
                        type="button"
                        variant="outline"
                        className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300"
                      >
                        <Download className="h-5 w-5" />
                      </Button>
                    </div>
                  </form>
                </div>

                {/* Contact Information & Social Links */}
                <div className="space-y-6">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                      Connect & Collaborate
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-green-500/50 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-green-500/25">
                            <Mail className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-foreground">Email</p>
                            <p className="text-muted-foreground font-mono text-sm">muhammad.salman.qa@email.com</p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-green-400 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-blue-500/50 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25">
                            <Linkedin className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-foreground">LinkedIn</p>
                            <p className="text-muted-foreground font-mono text-sm">linkedin.com/in/muhammad-salman-qa</p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-blue-400 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-purple-500/50 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-purple-500/25">
                            <Github className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-foreground">GitHub</p>
                            <p className="text-muted-foreground font-mono text-sm">github.com/muhammad-salman-qa</p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-purple-400 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                    
                    <div className="pt-4">
                      <Button 
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-lg py-4 rounded-lg shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
                      >
                        <Download className="mr-2 h-5 w-5" />
                        Download Resume
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-muted/30 rounded-lg border-l-4 border-green-400">
                <div className="text-green-400 font-mono text-sm">
                  ✓ Contact interface loaded successfully
                </div>
                <div className="text-muted-foreground text-xs mt-1">
                  Response time: &lt;24 hours | Available for: Full-time, Contract, Consulting
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">footer.info</span>
            </div>
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">echo "© 2024 Muhammad Salman. All rights reserved."</span>
              </p>
              <p className="text-muted-foreground mt-2">
                Made with <span className="text-red-500">❤</span> and lots of <span className="text-yellow-500">☕</span>
              </p>
              <div className="mt-4 text-green-500 text-sm">
                Portfolio v2.1.0 - Build #42 - Last updated: {new Date().toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        </div>
      </footer>
    </div>
  )
}
