'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Github, Linkedin, Facebook, Mail, Phone, Code, Database, Server, Palette, Download, ExternalLink, Menu, X, MessageCircle } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'عني' },
    { id: 'skills', label: 'المهارات' },
    { id: 'projects', label: 'المشاريع' },
    { id: 'contact', label: 'التواصل' }
  ]

  const skills = [
    { name: 'Java', level: 90, icon: <Code className="w-5 h-5" /> },
    { name: 'Spring Boot', level: 85, icon: <Server className="w-5 h-5" /> },
    { name: 'MySQL', level: 80, icon: <Database className="w-5 h-5" /> },
    { name: 'PostgreSQL', level: 75, icon: <Database className="w-5 h-5" /> },
    { name: 'MongoDB', level: 70, icon: <Database className="w-5 h-5" /> },
    { name: 'Docker', level: 65, icon: <Server className="w-5 h-5" /> },
    { name: 'Redis', level: 60, icon: <Database className="w-5 h-5" /> },
    { name: 'Microservices', level: 80, icon: <Server className="w-5 h-5" /> }
  ]

  const projects = [
    {
      title: 'نظام إدارة المستودعات',
      description: 'نظام متكامل لإدارة المستودعات باستخدام Spring Boot و PostgreSQL',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      features: ['إدارة المخزون', 'تتبع الطلبات', 'تقارير متقدمة']
    },
    {
      title: 'منصة التجارة الإلكترونية',
      description: 'منصة تجارة إلكترونية كاملة مع نظام دفع آمن',
      technologies: ['Java', 'Spring Security', 'MySQL', 'Redis'],
      features: ['سلة تسوق', 'نظام دفع', 'إدارة المستخدمين']
    },
    {
      title: 'نظام حجوزات الفنادق',
      description: 'نظام حجوزات فنادق متقدم مع واجهة برمجية RESTful',
      technologies: ['Java', 'Spring Boot', 'MongoDB', 'JWT'],
      features: ['حجوزات غرف', 'إدارة العملاء', 'نظام تقييم']
    }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Lotfy Dev
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 space-x-reverse">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`hover:text-purple-400 transition-colors ${
                    activeSection === item.id ? 'text-purple-400' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-right py-2 hover:text-purple-400 transition-colors ${
                    activeSection === item.id ? 'text-purple-400' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          } transition-all duration-1000`}>
            <div className="text-center md:text-right">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                لطفي محمد لطفي
              </h1>
              <h2 className="text-2xl md:text-3xl mb-4 text-purple-300">
                مطور باك اند Java
              </h2>
              <p className="text-lg mb-8 text-gray-300 leading-relaxed">
                متخصص في تطوير أنظمة باك إند قوية وفعالة باستخدام Java وتقنياتها الحديثة
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full"
                >
                  تواصل معي
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => scrollToSection('projects')}
                  className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 rounded-full"
                >
                  عرض المشاريع
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <img
                  src="/lotfymorad.jpg"
                  alt="Lotfy Mohamed"
                  className="relative w-80 h-80 rounded-full object-cover border-4 border-purple-400 shadow-2xl hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgdmlld0JveD0iMCAwIDMyMCAzMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMzIwIiBmaWxsPSIjMzMzIi8+CjxjaXJjbGUgY3g9IjE2MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9IiM5QzMzRkYiLz4KPHBhdGggZD0iTTE2MCAxODBDMTIwIDE4MCA4MCAyMDAgODAgMjQwQzgwIDI2MCAxMDAgMjgwIDE2MCAyODBDMjIwIDI4MCAyNDAgMjYwIDI0MCAyNDBDMjQwIDIwMCAyMDAgMTgwIDE2MCAxODBaIiBmaWxsPSIjOUMzM0ZGIi8+Cjx0ZXh0IHg9IjE2MCIgeT0iMTI1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIj5MTDwvdGV4dD4KPC9zdmc+';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            عني
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-white/10 backdrop-blur-md border-purple-400/30 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-purple-300">المعلومات الشخصية</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-purple-400" />
                    <span>+20 1288885707</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-purple-400" />
                    <span>favoritekiller88@gmail.com</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-md border-purple-400/30 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-purple-300">الخبرة المهنية</h3>
                <p className="text-gray-300 leading-relaxed">
                  مطور باك إند محترف بخبرة واسعة في تطوير تطبيقات الويب والأنظمة الموزعة.
                  متخصص في بناء واجهات برمجية RESTful، تصميم قواعد البيانات، وتطوير
                  الخدمات المصغرة (Microservices).
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            المهارات التقنية
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-md border-purple-400/30 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-purple-400">{skill.icon}</div>
                    <span className="font-bold">{skill.level}%</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3">{skill.name}</h3>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-black/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            المشاريع
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-md border-purple-400/30 hover:bg-white/15 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-purple-300">{project.title}</h3>
                    <ExternalLink className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-purple-600/30 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            تواصل معي
          </h2>
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-purple-400/30">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <a 
                    href="https://www.linkedin.com/in/lotfimohamed1?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BkqyjnvE0TZCMT7ZZ6xvFCQ%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-purple-600/20 rounded-lg hover:bg-purple-600/30 transition-colors group"
                  >
                    <Linkedin className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-bold">LinkedIn</h3>
                      <p className="text-sm text-gray-300">lotfimohamed1</p>
                    </div>
                  </a>
                  <a 
                    href="https://www.facebook.com/profile.php?id=61575559875773&mibextid=wwXIfr&mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-purple-600/20 rounded-lg hover:bg-purple-600/30 transition-colors group"
                  >
                    <Facebook className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-bold">Facebook</h3>
                      <p className="text-sm text-gray-300">Lotfy Mohamed</p>
                    </div>
                  </a>
                  <a 
                    href="tel:+201288885707"
                    className="flex items-center gap-4 p-4 bg-purple-600/20 rounded-lg hover:bg-purple-600/30 transition-colors group"
                  >
                    <Phone className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-bold">الهاتف</h3>
                      <p className="text-sm text-gray-300">+20 1288885707</p>
                    </div>
                  </a>
                  <a 
                    href="https://wa.me/201288885707"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-green-600/20 rounded-lg hover:bg-green-600/30 transition-colors group border border-green-400/30"
                  >
                    <MessageCircle className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-bold">WhatsApp</h3>
                      <p className="text-sm text-gray-300">+20 1288885707</p>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-purple-400/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-300">
            © 2024 Lotfy Mohamed. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
    </div>
  )
}