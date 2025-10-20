"use client";

import { Shield, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-background to-tech-elevated text-center">
      <div className="max-w-5xl mx-auto">
        {/* 🔹 Section Header */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-cyber bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About Me
        </motion.h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-16">
          Developer by Craft. Cyber Defender by Purpose.
        </p>

        {/* 🔹 Terminal WhoAmI */}
        <motion.div
          className="bg-black text-left text-green-400 font-mono rounded-xl p-6 mb-16 shadow-lg border border-cyber-primary/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="animate-typing overflow-hidden whitespace-nowrap border-r-4 border-green-400 pr-2 text-lg">
             whoami
          </p>
          <p className="mt-2 text-cyber-glow">Obasan Joseph</p>
          <p> role: Frontend Developer & Cybersecurity Analyst</p>
          <p> focus: Web Security, SIEM Analysis, and Interactive UI Development</p>
          <p>motto: "Building & securing the digital world, one system at a time."</p>
        </motion.div>

        {/* 🔹 Bio Section */}
        <motion.div
          className="bg-card border border-border rounded-2xl shadow-lg p-8 text-left mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-foreground">My Journey</h3>
          <p className="text-muted-foreground leading-relaxed">
            I’m a passionate <span className="text-cyber-primary font-medium">Frontend Developer </span>  
             and evolving <span className="text-cyber-secondary font-medium">Cybersecurity Analyst </span>  
            from Nigeria. My journey began with crafting intuitive, user-friendly web experiences 
            that combine design and performance. Over time, my curiosity for digital safety 
            evolved into a deep interest in <span className="text-cyber-glow font-medium">cyber defense</span>, 
            focusing on protecting systems, networks, and users from evolving threats.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-4">
            Today, I bridge creativity and security — ensuring every product I build is not just 
            beautiful, but also resilient, efficient, and secure. I believe that great design 
            and strong defense belong together in the digital world.
          </p>
        </motion.div>

        {/* 🔹 Focus Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="group"
            tabIndex={0}
          >
            <Card className="bg-card border border-border rounded-2xl shadow-lg transition-transform duration-300 group-focus:ring-2 group-focus:ring-cyber-primary group-focus:ring-offset-2">
              <CardContent className="p-6 text-left">
                <div className="flex items-center mb-4">
                  <Code className="h-8 w-8 text-cyber-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">Frontend Development</h3>
                </div>
                <p className="text-muted-foreground">
                  Specialized in creating responsive, intuitive, and performant user interfaces 
                  using modern frameworks like <strong>React</strong> and <strong>Vue.js</strong>. 
                  Focused on clean code, accessibility, and seamless user experience.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="group"
            tabIndex={0}
          >
            <Card className="bg-card border border-border rounded-2xl shadow-lg transition-transform duration-300 group-focus:ring-2 group-focus:ring-cyber-secondary group-focus:ring-offset-2">
              <CardContent className="p-6 text-left">
                <div className="flex items-center mb-4">
                  <Shield className="h-8 w-8 text-cyber-secondary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">Cybersecurity</h3>
                </div>
                <p className="text-muted-foreground">
                  Enthusiastic about network security, vulnerability assessment, 
                  penetration testing, and SIEM monitoring. Combining analytical 
                  thinking with technical precision to identify, assess, and neutralize threats.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
