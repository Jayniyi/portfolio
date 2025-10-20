import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-b from-tech-surface to-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-cyber bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your ideas into reality? Let’s collaborate and
            build something amazing together.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            className="bg-card border border-border rounded-2xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Let’s Connect
              </h3>

              <div className="space-y-6">
                <div className="flex items-center group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-cyber flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a
                      href="mailto:obasanjoseph9@gmail.com"
                      className="text-cyber-primary hover:underline"
                    >
                      obasanjoseph9@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-cyber flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-cyber-primary">Nigeria</p>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-cyber flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a
                      href="tel:07079887893"
                      className="text-cyber-primary hover:underline"
                    >
                      07079887893
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-border">
                <h4 className="font-medium text-foreground mb-4">Follow Me</h4>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://github.com/Jayniyi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-secondary hover:bg-gradient-cyber hover:shadow-glow transition-all duration-300"
                  >
                    <Github className="h-5 w-5 text-foreground" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/obasan-joseph-3695bb37b"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-secondary hover:bg-gradient-cyber hover:shadow-glow transition-all duration-300"
                  >
                    <Linkedin className="h-5 w-5 text-foreground" />
                  </a>
                  <a
                    href="mailto:obasanjoseph9@gmail.com"
                    className="p-3 rounded-lg bg-secondary hover:bg-gradient-cyber hover:shadow-glow transition-all duration-300"
                  >
                    <Mail className="h-5 w-5 text-foreground" />
                  </a>
                </div>
              </div>
            </CardContent>
          </motion.div>

          {/* Contact Form (Optional: can enable later) */}
          {/* 
          <motion.div
            className="bg-card border border-border rounded-2xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Send a Message
              </h3>

              <form className="space-y-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:ring-2 focus:ring-cyber-primary transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:ring-2 focus:ring-cyber-primary transition-all"
                  required
                />
                <textarea
                  placeholder="Message..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:ring-2 focus:ring-cyber-primary transition-all resize-none"
                  required
                ></textarea>
                <Button
                  type="submit"
                  className="w-full bg-gradient-cyber hover:shadow-cyber group"
                >
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </motion.div>
          */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
