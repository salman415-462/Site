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
  X,
  Star,
  Users,
  Target
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [visibleSections, setVisibleSections] = useState<string[]>([])
  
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

  const skills = [
    { name: "Test Automation", level: 95, category: "Testing" },
    { name: "Selenium WebDriver", level: 92, category: "Testing" },
    { name: "Python", level: 90, category: "Programming" },
    { name: "Pytest", level: 88, category: "Testing" },
    { name: "API Testing", level: 85, category: "Testing" },
    { name: "CI/CD", level: 82, category: "DevOps" },
    { name: "JavaScript", level: 75, category: "Programming" },
    { name: "Git", level: 88, category: "DevOps" }
  ]

  const projects = [
    {
      title: "E-commerce Test Automation Suite",
      description: "Comprehensive automation framework covering end-to-end user journeys, payment processing, and inventory management with 95% test coverage.",
      technologies: ["Selenium", "Python", "Pytest", "Jenkins"],
      impact: "Reduced testing time by 80%",
      type: "Web Automation"
    },
    {
      title: "API Testing Framework",
      description: "Robust REST API testing framework with comprehensive validation, performance testing, and automated reporting capabilities.",
      technologies: ["Postman", "Newman", "Python", "REST"],
      impact: "Caught 40+ critical bugs",
      type: "API Testing"
    },
    {
      title: "Cross-Browser Testing Solution",
      description: "Scalable testing infrastructure supporting multiple browsers and devices with parallel execution and detailed reporting.",
      technologies: ["Selenium Grid", "Docker", "Allure"],
      impact: "99.9% browser compatibility",
      type: "Cross-Platform"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-primary">Muhammad Salman</div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors">About</button>
              <button onClick={() => scrollToSection("skills")} className="text-foreground hover:text-primary transition-colors">Skills</button>
              <button onClick={() => scrollToSection("projects")} className="text-foreground hover:text-primary transition-colors">Projects</button>
              <button onClick={() => scrollToSection("certifications")} className="text-foreground hover:text-primary transition-colors">Certifications</button>
              <button onClick={() => scrollToSection("education")} className="text-foreground hover:text-primary transition-colors">Education</button>
              <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors">Contact</button>
              <ThemeToggle />
            </div>

            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-sm border-t">
            <div className="px-4 py-2 space-y-2">
              <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 hover:text-primary transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 hover:text-primary transition-colors">About</button>
              <button onClick={() => scrollToSection("skills")} className="block w-full text-left py-2 hover:text-primary transition-colors">Skills</button>
              <button onClick={() => scrollToSection("projects")} className="block w-full text-left py-2 hover:text-primary transition-colors">Projects</button>
              <button onClick={() => scrollToSection("certifications")} className="block w-full text-left py-2 hover:text-primary transition-colors">Certifications</button>
              <button onClick={() => scrollToSection("education")} className="block w-full text-left py-2 hover:text-primary transition-colors">Education</button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left py-2 hover:text-primary transition-colors">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground">
              Muhammad Salman
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground font-light">
              QA Automation Engineer
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Passionate about quality assurance and test automation. I build robust testing frameworks 
              that ensure software reliability and accelerate development cycles.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button 
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="text-lg px-8 py-3"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="text-lg px-8 py-3"
              >
                <Code className="mr-2 h-5 w-5" />
                View Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-24 ${visibleSections.includes("about") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">About Me</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated QA engineer with expertise in automation testing and quality assurance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                With a strong foundation in software testing and automation, I specialize in creating 
                comprehensive testing strategies that ensure product quality and reliability. My experience 
                spans across web applications, APIs, and mobile platforms.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                I believe in the power of automation to transform testing processes, reduce manual effort, 
                and provide faster feedback to development teams. My goal is to build testing frameworks 
                that are maintainable, scalable, and provide maximum coverage.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-muted-foreground">Test Suites</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">95%</div>
                  <div className="text-muted-foreground">Test Coverage</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="clean-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Target className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Quality Focus</h3>
                      <p className="text-muted-foreground">Ensuring the highest standards in software quality</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="clean-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Zap className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Automation Expert</h3>
                      <p className="text-muted-foreground">Building efficient and maintainable test automation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="clean-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Users className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold text-lg">Team Collaboration</h3>
                      <p className="text-muted-foreground">Working closely with development teams for better outcomes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-24 section-gradient ${visibleSections.includes("skills") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
            <p className="text-xl text-muted-foreground">
              Technologies and tools I work with to deliver quality software
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <Card key={skill.name} className="skill-card">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{skill.level}%</div>
                  <h3 className="font-semibold mb-2">{skill.name}</h3>
                  <Badge variant="secondary" className="text-xs">{skill.category}</Badge>
                  <Progress 
                    value={visibleSections.includes("skills") ? skill.level : 0} 
                    className="mt-4"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-24 ${visibleSections.includes("projects") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground">
              Some of my recent work in test automation and quality assurance
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="project-card group">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline">{project.type}</Badge>
                    <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">{tech}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center text-sm text-primary font-medium">
                    <Star className="h-4 w-4 mr-1" />
                    {project.impact}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`py-24 section-gradient ${visibleSections.includes("certifications") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Certifications</h2>
            <p className="text-xl text-muted-foreground">
              Professional certifications and achievements in quality assurance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">ISTQB Foundation Level</h3>
                <p className="text-muted-foreground mb-3">International Software Testing Qualifications Board</p>
                <Badge variant="secondary">2023</Badge>
              </CardContent>
            </Card>

            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TestTube className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Selenium WebDriver</h3>
                <p className="text-muted-foreground mb-3">Advanced Test Automation Certification</p>
                <Badge variant="secondary">2023</Badge>
              </CardContent>
            </Card>

            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Python for Testing</h3>
                <p className="text-muted-foreground mb-3">Test Automation with Python Certification</p>
                <Badge variant="secondary">2022</Badge>
              </CardContent>
            </Card>

            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">API Testing</h3>
                <p className="text-muted-foreground mb-3">REST API Testing and Validation</p>
                <Badge variant="secondary">2022</Badge>
              </CardContent>
            </Card>

            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Agile Testing</h3>
                <p className="text-muted-foreground mb-3">Agile and Scrum Testing Methodologies</p>
                <Badge variant="secondary">2022</Badge>
              </CardContent>
            </Card>

            <Card className="cert-card">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Security Testing</h3>
                <p className="text-muted-foreground mb-3">Web Application Security Testing</p>
                <Badge variant="secondary">2023</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-24 ${visibleSections.includes("education") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Education</h2>
            <p className="text-xl text-muted-foreground">
              Academic background and continuous learning journey
            </p>
          </div>

          <div className="space-y-8">
            <Card className="education-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">Bachelor of Science in Computer Science</h3>
                        <p className="text-lg text-muted-foreground">University of Engineering & Technology</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="text-sm">2020 - 2024</Badge>
                        <p className="text-sm text-muted-foreground mt-1">GPA: 3.8/4.0</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Relevant Coursework:</h4>
                        <ul className="text-muted-foreground space-y-1">
                          <li>• Software Engineering & Testing</li>
                          <li>• Database Systems & Management</li>
                          <li>• Data Structures & Algorithms</li>
                          <li>• Software Quality Assurance</li>
                          <li>• Web Development & Technologies</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Key Projects:</h4>
                        <ul className="text-muted-foreground space-y-1">
                          <li>• Automated Testing Framework Development</li>
                          <li>• CI/CD Pipeline Implementation</li>
                          <li>• Web Application Testing Suite</li>
                          <li>• API Testing & Documentation</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="education-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">QA Automation Specialist Program</h3>
                        <p className="text-lg text-muted-foreground">SDET Academy</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="text-sm">2023</Badge>
                        <p className="text-sm text-muted-foreground mt-1">Honor Graduate</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Focus Areas:</h4>
                        <ul className="text-muted-foreground space-y-1">
                          <li>• Test Automation Architecture</li>
                          <li>• API Testing & Validation</li>
                          <li>• Performance Testing</li>
                          <li>• Mobile Testing Strategies</li>
                          <li>• DevOps for QA Engineers</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Capstone Project:</h4>
                        <p className="text-muted-foreground">
                          Built comprehensive automation framework for e-commerce platform with 95% test coverage, 
                          including API testing, UI automation, and performance testing components.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 section-gradient ${visibleSections.includes("contact") ? "fade-in" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Let's Work Together</h2>
            <p className="text-xl text-muted-foreground">
              Ready to improve your software quality? Let's discuss your testing needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <form className="space-y-6">
                <div>
                  <Input placeholder="Your Name" className="h-12" />
                </div>
                <div>
                  <Input type="email" placeholder="Your Email" className="h-12" />
                </div>
                <div>
                  <Textarea rows={5} placeholder="Tell me about your project..." />
                </div>
                <Button size="lg" className="w-full">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-6">Connect</h3>
              <div className="space-y-4">
                <Card className="contact-card">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-muted-foreground text-sm">muhammad.salman.qa@email.com</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="contact-card">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">LinkedIn</div>
                        <div className="text-muted-foreground text-sm">Muhammad Salman</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="contact-card">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">GitHub</div>
                        <div className="text-muted-foreground text-sm">@muhammad-salman-qa</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button variant="outline" size="lg" className="w-full mt-6">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 Muhammad Salman. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}