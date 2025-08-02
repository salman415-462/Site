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
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">Terminal - 120x40</span>
            </div>
            <CardContent className="terminal-content text-left space-y-6">
              <div>
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">whoami</span>
              </div>
              <div className="text-2xl md:text-4xl font-bold terminal-glow text-green-500">
                Muhammad Salman
              </div>
              
              <div>
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">cat role.txt</span>
              </div>
              <div className="text-lg md:text-xl text-muted-foreground">
                QA Automation Engineer | Python + Selenium + Pytest
              </div>
              
              <div>
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">echo $TAGLINE</span>
              </div>
              <div className="text-yellow-500 italic mb-8">
                "{currentTextIndex < texts.length ? typedText : texts[texts.length - 1]}"
                <span className="animate-pulse">|</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => scrollToSection("contact")}
                  className="bg-green-500 hover:bg-green-600 text-black font-semibold"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Hire Me
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection("projects")}
                  className="border-green-500 text-green-500 hover:bg-green-500 hover:text-black"
                >
                  <Code className="mr-2 h-4 w-4" />
                  View Projects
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
        <div className="max-w-6xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">project_logs.txt</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-6">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">find ./projects -name "*.test" -type f</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <Card key={index} className="project-card bg-muted/50 hover:bg-muted/70">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-yellow-500 text-xl">{project.title}</CardTitle>
                        <project.icon className="h-6 w-6 text-green-500" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        {project.links.map((link, linkIndex) => (
                          <Button
                            key={linkIndex}
                            variant="ghost"
                            size="sm"
                            className="text-green-500 hover:text-green-600 p-0"
                          >
                            {link.type === "github" && <Github className="mr-1 h-4 w-4" />}
                            {link.type === "demo" && <ExternalLink className="mr-1 h-4 w-4" />}
                            {link.type === "docs" && <FileText className="mr-1 h-4 w-4" />}
                            {link.type === "dashboard" && <Cpu className="mr-1 h-4 w-4" />}
                            {link.type === "video" && <ExternalLink className="mr-1 h-4 w-4" />}
                            {link.type.charAt(0).toUpperCase() + link.type.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-6 text-green-500">
                Project search completed. {projects.length} test suites found.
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
      <section id="contact" className={`py-20 ${visibleSections.includes("contact") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <Card className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-muted-foreground text-sm ml-2">contact_form.sh</span>
            </div>
            <CardContent className="terminal-content">
              <div className="mb-6">
                <span className="text-green-500">root@portfolio:~$</span>{" "}
                <span className="text-blue-500">./contact_form.sh --init</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Form */}
                <div>
                  <h3 className="text-yellow-500 text-xl font-semibold mb-4">Send Message</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">$ echo "Enter your name:"</label>
                      <Input 
                        placeholder="Your Name" 
                        required 
                        className="bg-muted border-border focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">$ echo "Enter your email:"</label>
                      <Input 
                        type="email" 
                        placeholder="your.email@domain.com" 
                        required 
                        className="bg-muted border-border focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">$ cat &gt; message.txt</label>
                      <Textarea 
                        rows={5} 
                        placeholder="Your message here..." 
                        required 
                        className="bg-muted border-border focus:border-green-500"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="bg-green-500 hover:bg-green-600 text-black font-semibold"
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-yellow-500 text-xl font-semibold mb-4">Connect With Me</h3>
                  <div className="space-y-4">
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-green-500" />
                          <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-muted-foreground text-sm">muhammad.salman.qa@email.com</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Linkedin className="h-5 w-5 text-blue-500" />
                          <div>
                            <p className="font-semibold">LinkedIn</p>
                            <p className="text-muted-foreground text-sm">linkedin.com/in/muhammad-salman-qa</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Github className="h-5 w-5 text-yellow-500" />
                          <div>
                            <p className="font-semibold">GitHub</p>
                            <p className="text-muted-foreground text-sm">github.com/muhammad-salman-qa</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Download className="h-5 w-5 text-red-500" />
                          <div>
                            <p className="font-semibold">Resume</p>
                            <Button 
                              variant="ghost" 
                              className="text-green-500 hover:text-green-600 p-0 h-auto"
                            >
                              Download CV
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 text-green-500">
                Contact module initialized. Ready to receive messages.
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
