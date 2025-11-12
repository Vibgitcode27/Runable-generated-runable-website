import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { siteConfig } from '@/config';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable Web Applications',
    excerpt: 'Exploring architectural patterns and best practices for building modern, scalable web applications that can handle millions of users.',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'Engineering',
    tags: ['Architecture', 'Scalability', 'Web Development']
  },
  {
    id: '2',
    title: 'The Art of Clean Code',
    excerpt: 'A deep dive into writing maintainable, readable code that stands the test of time. Learn principles that will make your codebase a joy to work with.',
    date: '2024-01-10',
    readTime: '6 min read',
    category: 'Best Practices',
    tags: ['Clean Code', 'Software Engineering', 'Development']
  },
  {
    id: '3',
    title: 'Modern Design Systems',
    excerpt: 'Understanding how to build and maintain design systems that scale across products and teams while maintaining consistency.',
    date: '2024-01-05',
    readTime: '10 min read',
    category: 'Design',
    tags: ['Design Systems', 'UI/UX', 'Frontend']
  },
  {
    id: '4',
    title: 'TypeScript Advanced Patterns',
    excerpt: 'Mastering advanced TypeScript patterns for type-safe applications. From generics to conditional types, we cover it all.',
    date: '2023-12-28',
    readTime: '12 min read',
    category: 'Engineering',
    tags: ['TypeScript', 'JavaScript', 'Web Development']
  },
  {
    id: '5',
    title: 'Performance Optimization Strategies',
    excerpt: 'Practical techniques for optimizing web application performance, from code splitting to lazy loading and beyond.',
    date: '2023-12-20',
    readTime: '9 min read',
    category: 'Performance',
    tags: ['Performance', 'Optimization', 'Frontend']
  },
  {
    id: '6',
    title: 'The Future of Web Development',
    excerpt: 'Exploring emerging technologies and trends that are shaping the future of web development and what it means for developers.',
    date: '2023-12-15',
    readTime: '7 min read',
    category: 'Insights',
    tags: ['Future', 'Trends', 'Web Development']
  }
];

const categories = ['All', 'Engineering', 'Design', 'Best Practices', 'Performance', 'Insights'];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img 
                src="/images/logo.png" 
                alt="Logo" 
                className="h-8 w-8 object-contain"
              />
              <span className="font-semibold text-lg">{siteConfig.name}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <a 
                href="#about" 
                className="px-5 py-2 rounded-full bg-muted text-foreground text-sm font-medium hover:bg-border transition-colors"
              >
                About
              </a>
              <a 
                href="#blog" 
                className="px-5 py-2 rounded-full bg-muted text-foreground text-sm font-medium hover:bg-border transition-colors"
              >
                Blog
              </a>
              <a 
                href="#contact" 
                className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20">
          <img 
            src="/images/hero-bg.png" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for collaboration
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <img 
              src="/images/profile.png" 
              alt="Vibhor Phalke" 
              className="w-32 h-32 rounded-full mx-auto mb-8 object-cover border-4 border-background shadow-lg"
            />
            
            <h1 className="text-6xl lg:text-8xl font-bold mb-6 tracking-tight">
              Hi, I'm <span className="font-serif-accent italic text-primary">Vibhor</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {siteConfig.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4"
          >
            <a 
              href="#blog" 
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Read my blog
            </a>
            <a 
              href="#about" 
              className="px-6 py-3 rounded-full bg-muted text-foreground font-medium hover:bg-border transition-colors"
            >
              Learn more
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 lg:px-12 bg-card">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              About <span className="font-serif-accent italic text-primary">me</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a software engineer and design enthusiast passionate about building beautiful, 
                functional web experiences. With over a decade of experience in the industry, 
                I've worked with startups and established companies to create products that users love.
              </p>
              
              <p>
                My expertise spans across modern web technologies, system architecture, and design systems. 
                I believe in writing clean, maintainable code and creating interfaces that are both 
                aesthetically pleasing and highly functional.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open source, 
                or writing about my learnings and experiences in web development.
              </p>
            </div>

            <div className="mt-12 flex gap-4">
              <a 
                href="https://twitter.com/vibhorphalke" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/vibhorphalke" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com/vibhorphalke" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="mailto:hello@vibhorphalke.com"
                className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="blog" className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Latest <span className="font-serif-accent italic text-primary">articles</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Thoughts and insights on web development, design, and technology.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg group"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}</span>
                  <span>•</span>
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>

                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                  <Tag className="w-3 h-3" />
                  {post.category}
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="py-16 px-6 lg:px-12 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/images/logo.png" 
                  alt="Logo" 
                  className="h-10 w-10 object-contain"
                />
                <span className="font-bold text-xl">{siteConfig.name}</span>
              </div>
              <p className="text-muted-foreground mb-6">
                {siteConfig.description}
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://twitter.com/vibhorphalke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com/in/vibhorphalke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://github.com/vibhorphalke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:hello@vibhorphalke.com"
                  className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Get in touch</h3>
              <p className="text-muted-foreground mb-4">
                Have a project in mind or want to collaborate? Feel free to reach out!
              </p>
              <a 
                href="mailto:hello@vibhorphalke.com"
                className="inline-flex px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Send me an email
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
