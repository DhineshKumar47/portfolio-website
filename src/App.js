import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { AppBar, Toolbar, Typography, Button, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Email, Phone, LinkedIn, Code, Work, School, Build } from '@mui/icons-material';
import { useState } from 'react';

// Import Framer Motion
import { motion, useAnimation, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';

// Create theme
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00bcd4',
    },
    secondary: {
      main: '#ff4081',
    },
    background: {
      default: '#0a1929',
      paper: '#1a2027',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
  },
});

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardAnimation = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3
    }
  }
};

const pulseAnimation = {
  initial: { scale: 1 },
  animate: { 
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse"
    }
  }
};

// Animated Component Wrapper
const AnimatedSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeInUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'summary', label: 'Summary' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
  ];

  const skills = {
    frontend: ['React.js', 'Redux', 'MUI', 'JavaScript'],
    backend: ['Node.js', 'Express.js'],
    databases: ['MySQL (optimization, complex queries)', 'Redis (caching)'],
    cloud: ['AWS (S3 Bucket)', 'Vercel'],
    tools: ['RESTful APIs', 'WebSockets', 'JWT Authentication', 'Axios', 'EaseBuzz (Payment Gateway)', 'Cron Jobs', 'Git', 'CI/CD basics']
  };

  const experiences = [
    {
      company: 'Vectee Technologies',
      period: 'Mar 2023 to Sep 2025',
      position: 'Software Engineer | React.js • Node.js • MySQL • Redis',
      achievements: [
        'Engineered full-stack web apps using React.js, Node.js, MySQL, and Redis for Payroll, POS, and Subscription systems',
        'Optimized backend APIs and SQL queries, improving performance by 30–40% across critical modules',
        'Automated payroll workflows and integrated PDF generation + WhatsApp delivery, reducing processing time by 60%',
        'Implemented JWT authentication, RBAC, and secure routing, enhancing platform security and reducing manual access errors',
        'Built real-time dashboards using cron jobs and WebSockets; processed attendance logs and sales data with <300ms latency',
        'Enhanced front-end UX with reusable UI components, form validation, and drag-and-drop interactions'
      ]
    }
  ];

  const projects = [
    {
      title: 'Payroll Management System',
      description: 'Automated payroll engine integrating attendance, leave, and allowances/deductions',
      highlight: 'Reduced payroll time by 60%',
      icon: '💰'
    },
    {
      title: 'Subscription Management Platform',
      description: 'Implemented tier-based pricing, proration, and expiry reminders',
      highlight: 'Improved client retention',
      icon: '📊'
    },
    {
      title: 'Sales & POS System',
      description: 'Built role-specific React.js + MUI dashboards with live location tracking & detailed sales reports',
      highlight: 'Real-time sales analytics',
      icon: '🛒'
    }
  ];

  const stats = [
    { value: '60%', label: 'Reduced Processing Time', color: '#00bcd4' },
    { value: '40%', label: 'Reduced DB Load', color: '#00bcd4' },
    { value: '3+', label: 'Years Experience', color: '#00bcd4' },
    { value: '30-40%', label: 'Performance Boost', color: '#00bcd4' }
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Navigation with animation */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AppBar position="fixed" sx={{ backgroundColor: 'rgba(10, 25, 41, 0.9)', backdropFilter: 'blur(10px)' }}>
          <Container maxWidth="lg">
            <Toolbar>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: '#00bcd4' }}>
                  DK
                </Typography>
              </motion.div>
              
              {/* Desktop Navigation */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                {sections.map((section, index) => (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      color="inherit"
                      href={`#${section.id}`}
                      sx={{ textTransform: 'none', fontWeight: 500 }}
                    >
                      {section.label}
                    </Button>
                  </motion.div>
                ))}
              </Box>
              
              {/* Mobile Menu Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <IconButton
                  color="inherit"
                  edge="end"
                  onClick={handleDrawerToggle}
                  sx={{ display: { xs: 'block', md: 'none' } }}
                >
                  <MenuIcon />
                </IconButton>
              </motion.div>
            </Toolbar>
          </Container>
        </AppBar>
      </motion.div>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240, backgroundColor: '#1a2027' },
        }}
      >
        <Toolbar />
        <List>
          {sections.map((section) => (
            <motion.div
              key={section.id}
              whileHover={{ x: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <ListItem 
                button 
                component="a" 
                href={`#${section.id}`}
                onClick={handleDrawerToggle}
              >
                <ListItemText primary={section.label} />
              </ListItem>
            </motion.div>
          ))}
        </List>
      </Drawer>

      <Toolbar /> {/* Spacer for fixed AppBar */}

<Box id="home" sx={{ py: 12, background: 'linear-gradient(135deg, #0a1929 0%, #1a2027 100%)', overflow: 'hidden' }}>
  <Container maxWidth="lg">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        alignItems: 'center',
        gap: 6 
      }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1 }}
        >
          <Box sx={{ 
            position: 'relative',
            width: { xs: 250, md: 350 },
            height: { xs: 250, md: 350 },
            margin: '0 auto'
          }}>

            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity }
              }}
              style={{
                position: 'absolute',
                top: -10,
                left: -10,
                right: -10,
                bottom: -10,
                background: 'linear-gradient(45deg, #00bcd4, #ff4081, #00bcd4)',
                borderRadius: '50%',
                filter: 'blur(10px)',
                opacity: 0.3,
                zIndex: 0
              }}
            />
            
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid #00bcd4',
                boxShadow: '0 0 30px rgba(0, 188, 212, 0.4)',
                zIndex: 1,
                backgroundColor: '#1a2027',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >

              <Box
                component="img"
                src="/profile.png"
                alt="Dhinesh Kumar V"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)'
                  }
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.style.width = '100%';
                  fallback.style.height = '100%';
                  fallback.style.display = 'flex';
                  fallback.style.alignItems = 'center';
                  fallback.style.justifyContent = 'center';
                  fallback.style.backgroundColor = '#0a1929';
                  fallback.style.color = '#00bcd4';
                  fallback.style.fontSize = '3rem';
                  fallback.style.fontWeight = 'bold';
                  fallback.textContent = 'DK';
                  e.target.parentNode.appendChild(fallback);
                }}
              />
              
              {/* Decorative Circles */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  position: 'absolute',
                  top: '10%',
                  left: '10%',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0, 188, 212, 0.6)',
                  zIndex: 2
                }}
              />
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, -180, -360]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  position: 'absolute',
                  bottom: '15%',
                  right: '15%',
                  width: '15px',
                  height: '15px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 64, 129, 0.6)',
                  zIndex: 2
                }}
              />
            </Box>
            
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                position: 'absolute',
                top: '10%',
                right: '-20px',
                backgroundColor: '#1a2027',
                padding: '8px 16px',
                borderRadius: '20px',
                border: '2px solid #00bcd4',
                zIndex: 2
              }}
            >
              <Typography variant="caption" sx={{ color: '#00bcd4', fontWeight: 'bold' }}>
                React.js
              </Typography>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              style={{
                position: 'absolute',
                bottom: '20%',
                left: '-30px',
                backgroundColor: '#1a2027',
                padding: '8px 16px',
                borderRadius: '20px',
                border: '2px solid #ff4081',
                zIndex: 2
              }}
            >
              <Typography variant="caption" sx={{ color: '#ff4081', fontWeight: 'bold' }}>
                Node.js
              </Typography>
            </motion.div>
          </Box>
        </motion.div>

        <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Typography variant="h1" sx={{ 
              mb: 2, 
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              background: 'linear-gradient(45deg, #00bcd4, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Dhinesh Kumar V
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Typography variant="h3" sx={{ 
              mb: 4, 
              color: '#00bcd4',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              justifyContent: { xs: 'center', md: 'flex-start' }
            }}>
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                💻
              </motion.span>
              Full Stack Developer
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Typography variant="h6" sx={{ 
              mb: 6, 
              maxWidth: 800, 
              opacity: 0.8,
              textAlign: { xs: 'center', md: 'left' }
            }}>
              React.js + Node.js specialist with 3 years of experience building scalable, 
              high-performance applications and automating complex workflows.
            </Typography>
          </motion.div>
          
          {/* Contact Buttons */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <Box sx={{ 
              display: 'flex', 
              gap: 4, 
              flexWrap: 'wrap', 
              mb: 8,
              justifyContent: { xs: 'center', md: 'flex-start' }
            }}>
              <motion.div
                variants={cardAnimation}
                whileHover="hover"
              >
                <Button 
                  variant="contained" 
                  startIcon={<Email />}
                  href="mailto:dinesh5047dk@gmail.com"
                  sx={{ 
                    px: 4, 
                    py: 1.5, 
                    borderRadius: 2,
                    background: 'linear-gradient(45deg, #00bcd4, #0097a7)'
                  }}
                >
                  dinesh5047dk@gmail.com
                </Button>
              </motion.div>
              
              <motion.div
                variants={cardAnimation}
                whileHover="hover"
              >
                <Button 
                  variant="outlined" 
                  startIcon={<Phone />}
                  href="tel:8778635009"
                  sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                >
                  8778635009
                </Button>
              </motion.div>
            </Box>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Box sx={{ 
              display: 'flex', 
              gap: 2,
              justifyContent: { xs: 'center', md: 'flex-start' }
            }}>
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <IconButton 
                  href="https://linkedin.com/in/dhinesh-kumar-50a83b252/"
                  target="_blank"
                  sx={{ 
                    backgroundColor: 'rgba(0, 119, 181, 0.1)',
                    '&:hover': { backgroundColor: 'rgba(0, 119, 181, 0.2)' }
                  }}
                >
                  <LinkedIn />
                </IconButton>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <IconButton 
                  href="https://github.com/DhineshKumar47"
                  target="_blank"
                  sx={{ 
                    backgroundColor: 'rgba(24, 23, 23, 0.1)',
                    '&:hover': { backgroundColor: 'rgba(24, 23, 23, 0.2)' }
                  }}
                >
                  <Typography sx={{ fontSize: '1.5rem' }}>🐙</Typography>
                </IconButton>
              </motion.div>
              
            </Box>
          </motion.div>
        </Box>
      </Box>

      {/* Animated Stats Below */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: 6, 
          flexWrap: 'wrap',
          mt: 8 
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={cardAnimation}
              whileHover="hover"
              custom={index}
            >
              <Box sx={{ 
                textAlign: 'center', 
                p: 3, 
                backgroundColor: 'rgba(0, 188, 212, 0.1)',
                borderRadius: 2,
                minWidth: 150,
                border: '1px solid rgba(0, 188, 212, 0.3)'
              }}>
                <motion.div
                  variants={pulseAnimation}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: index * 0.2 }}
                >
                  <Typography variant="h3" sx={{ 
                    color: stat.color, 
                    fontWeight: 700,
                    background: 'linear-gradient(45deg, #00bcd4, #ffffff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    {stat.value}
                  </Typography>
                </motion.div>
                <Typography variant="body1" sx={{ mt: 1 }}>{stat.label}</Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </motion.div>
    </motion.div>
  </Container>
</Box>

      {/* Professional Summary */}
      <AnimatedSection>
        <Box id="summary" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h2" sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Work />
                </motion.span>
                Professional Summary
              </Typography>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ p: 4, backgroundColor: 'rgba(0, 188, 212, 0.1)', borderRadius: 2, borderLeft: '4px solid #00bcd4' }}>
                  <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                    Full Stack Developer (React.js + Node.js) with 3 years of experience building scalable, 
                    high-performance applications and automating complex workflows. Strong in API development, 
                    SQL optimization, real-time systems, caching, and secure authentication. Known for reducing 
                    processing time by 60%, cutting DB load by 40%, and delivering clean, maintainable code 
                    across full-stack projects.
                  </Typography>
                </Box>
              </motion.div>
            </motion.div>
          </Container>
        </Box>
      </AnimatedSection>

      {/* Skills Section */}
      <AnimatedSection delay={0.1}>
        <Box id="skills" sx={{ py: 8, backgroundColor: 'rgba(0, 188, 212, 0.05)' }}>
          <Container maxWidth="lg">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h2" sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Build />
                </motion.div>
                Technical Skills
              </Typography>
              
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 4 }}>
                  {Object.entries(skills).map(([category, items], index) => (
                    <motion.div
                      key={category}
                      variants={cardAnimation}
                      custom={index}
                    >
                      <Box sx={{ 
                        p: 3, 
                        backgroundColor: 'background.paper', 
                        borderRadius: 2,
                        boxShadow: 1,
                        height: '100%'
                      }}>
                        <Typography variant="h6" sx={{ mb: 2, color: '#00bcd4', textTransform: 'capitalize' }}>
                          {category}
                        </Typography>
                        <Box component="ul" sx={{ pl: 2 }}>
                          {items.map((skill, skillIndex) => (
                            <motion.li
                              key={skillIndex}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: skillIndex * 0.1 }}
                              viewport={{ once: true }}
                              style={{ listStyle: 'none' }}
                            >
                              <Box 
                                sx={{ 
                                  mb: 1, 
                                  p: 1,
                                  borderRadius: 1,
                                  backgroundColor: 'rgba(0, 188, 212, 0.05)'
                                }}
                              >
                                <Typography variant="body1">{skill}</Typography>
                              </Box>
                            </motion.li>
                          ))}
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </motion.div>
          </Container>
        </Box>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <Box id="experience" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h2" sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Work />
                </motion.div>
                Experience
              </Typography>
              
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>{exp.position}</Typography>
                        <Typography variant="h6" sx={{ color: '#00bcd4' }}>{exp.company}</Typography>
                      </Box>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                      >
                        <Typography variant="body1" sx={{ 
                          backgroundColor: 'rgba(0, 188, 212, 0.1)', 
                          px: 2, 
                          py: 1, 
                          borderRadius: 1,
                          fontWeight: 500
                        }}>
                          {exp.period}
                        </Typography>
                      </motion.div>
                    </Box>
                    
                    <Box component="ul" sx={{ pl: 3, mt: 3 }}>
                      {exp.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          viewport={{ once: true }}
                          style={{ listStyle: 'none', marginBottom: '16px' }}
                        >
                          <Box 
                            sx={{ 
                              p: 2,
                              borderRadius: 1,
                              backgroundColor: 'rgba(0, 188, 212, 0.05)',
                              borderLeft: '3px solid #00bcd4'
                            }}
                          >
                            <Typography variant="body1">{achievement}</Typography>
                          </Box>
                        </motion.li>
                      ))}
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </motion.div>
          </Container>
        </Box>
      </AnimatedSection>

      {/* Projects Section */}
      <AnimatedSection delay={0.3}>
        <Box id="projects" sx={{ py: 8, backgroundColor: 'rgba(0, 188, 212, 0.05)' }}>
          <Container maxWidth="lg">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h2" sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Code />
                </motion.div>
                Projects
              </Typography>
              
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 4 }}>
                  {projects.map((project, index) => (
                    <motion.div
                      key={index}
                      variants={cardAnimation}
                      whileHover="hover"
                      custom={index}
                    >
                      <Box 
                        sx={{ 
                          p: 3, 
                          backgroundColor: 'background.paper', 
                          borderRadius: 2,
                          boxShadow: 2,
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + 0.5 }}
                          style={{ fontSize: '2rem', marginBottom: '16px' }}
                        >
                          {project.icon}
                        </motion.div>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#00bcd4' }}>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 3, opacity: 0.9, flexGrow: 1 }}>
                          {project.description}
                        </Typography>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                        >
                          <Box sx={{ 
                            p: 2, 
                            backgroundColor: 'rgba(255, 64, 129, 0.1)', 
                            borderRadius: 1,
                            border: '1px solid rgba(255, 64, 129, 0.3)'
                          }}>
                            <Typography variant="body2" sx={{ color: '#ff4081', fontWeight: 600 }}>
                              {project.highlight}
                            </Typography>
                          </Box>
                        </motion.div>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </motion.div>
          </Container>
        </Box>
      </AnimatedSection>

      {/* Education Section */}
      <AnimatedSection delay={0.4}>
        <Box id="education" sx={{ py: 8 }}>
          <Container maxWidth="lg">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h2" sx={{ mb: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <School />
                </motion.div>
                Education
              </Typography>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ 
                  p: 4, 
                  backgroundColor: 'rgba(0, 188, 212, 0.1)', 
                  borderRadius: 2,
                  borderLeft: '4px solid #00bcd4'
                }}>
                  <Typography variant="h5" sx={{ mb: 1, fontWeight: 600 }}>
                    B.E. Civil Engineering
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 2, color: '#00bcd4' }}>
                    Vels University, Chennai
                  </Typography>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    style={{ 
                      height: '2px', 
                      backgroundColor: '#00bcd4',
                      marginBottom: '16px'
                    }}
                  />
                  <Typography variant="body1">
                    Graduated: April 2021
                  </Typography>
                </Box>
              </motion.div>
            </motion.div>
          </Container>
        </Box>
      </AnimatedSection>

      {/* Footer */}
      <AnimatedSection delay={0.5}>
        <Box sx={{ py: 4, backgroundColor: 'background.paper', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Typography variant="body2">
                © {new Date().getFullYear()} Dhinesh Kumar V. All rights reserved.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <IconButton href="mailto:dinesh5047dk@gmail.com" color="primary">
                    <Email />
                  </IconButton>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <IconButton href="tel:8778635009" color="primary">
                    <Phone />
                  </IconButton>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <IconButton href="https://linkedin.com/in/dhinesh-kumar-50a83b252/" target="_blank" color="primary">
                    <LinkedIn />
                  </IconButton>
                </motion.div>
              </Box>
            </Box>
          </Container>
        </Box>
      </AnimatedSection>

      {/* Floating Action Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 1000
        }}
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              borderRadius: '50%',
              minWidth: '60px',
              height: '60px',
              boxShadow: 3
            }}
          >
            ↑
          </Button>
        </motion.div>
      </motion.div>
    </ThemeProvider>
  );
}

export default App;