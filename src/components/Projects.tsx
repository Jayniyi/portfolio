import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Shield, Activity, Globe } from "lucide-react";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("frontend");
  const [news, setNews] = useState([]);
  const [labs, setLabs] = useState([
    { title: "SOC Level 1 Room", date: "Oct 2025", platform: "TryHackMe" },
    { title: "Phishing Analysis Lab", date: "Oct 2025", platform: "TryHackMe" },
    { title: "Active Directory Basics", date: "Sept 2025", platform: "TryHackMe" },
    { title: "Pentesting Fundamentals", date: "Sept 2025", platform: "TryHackMe" },
    { title: "Doc Fundamentals", date: "Aug 2025", platform: "BTLO" },
    { title: "Ethical Hacking Course", date: "Ongoing", platform: "Cisco Networking Academy" },
  ]);

  useEffect(() => {
    if (activeTab !== "cybersecurity") return;

    // Load LinkedIn & Twitter scripts dynamically
    const linkedinId = "linkedin-badges-script";
    if (!document.getElementById(linkedinId)) {
      const linkedinScript = document.createElement("script");
      linkedinScript.src = "https://platform.linkedin.com/badges/js/profile.js";
      linkedinScript.async = true;
      linkedinScript.defer = true;
      linkedinScript.id = linkedinId;
      document.body.appendChild(linkedinScript);
    }

    const twitterId = "twitter-embed-script";
    if (!document.getElementById(twitterId)) {
      const twitterScript = document.createElement("script");
      twitterScript.src = "https://platform.twitter.com/widgets.js";
      twitterScript.async = true;
      twitterScript.id = twitterId;
      document.body.appendChild(twitterScript);
    }

    // Fetch latest cybersecurity news
    const fetchNews = async () => {
      try {
        const res = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://thehackernews.com/feeds/posts_default.xml"
        );
        const data = await res.json();
        setNews(data.items.slice(0, 4)); // top 4
      } catch (err) {
        console.error("Error fetching cyber news:", err);
      }
    };

    fetchNews();
  }, [activeTab]);

  return (
    <section className="py-20 px-6 bg-tech-surface" id="projects">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-cyber bg-clip-text text-transparent">
            Projects & Demos
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            A showcase of my work and technical skills
          </p>

          <div className="flex justify-center gap-4">
            <Button
              variant={activeTab === "frontend" ? "default" : "outline"}
              onClick={() => setActiveTab("frontend")}
            >
              Frontend Projects
            </Button>
            <Button
              variant={activeTab === "cybersecurity" ? "default" : "outline"}
              onClick={() => setActiveTab("cybersecurity")}
            >
              Cybersecurity Projects
            </Button>
          </div>
        </div>

        {/* FRONTEND PROJECTS */}
        {activeTab === "frontend" && (
          <div className="flex flex-wrap gap-8 justify-center">
            {[
              {
                img: "/tictactoe.png",
                title: "Tic Tac Toe Game",
                desc: "Fun browser game built with React.",
                tech: ["React", "CSS", "Game"],
                github: "https://github.com/Jayniyi/x-and-o",
                live: "https://ttic-tacc-toe.netlify.app/",
              },
              {
                img: "/kudaclone.png",
                title: "Kuda Clone",
                desc: "A responsive modern web clone of Kuda Bank.",
                tech: ["HTML", "CSS", "Bulma"],
                github: "https://github.com/Jayniyi/kuda-clone",
                live: "https://lucky-lebkuchen-e9fd1a.netlify.app/",
              },
              {
                img: "/Jayfoodz.png",
                title: "Jayniyi Food Website",
                desc: "Modern food ordering platform with beautiful UI.",
                tech: ["HTML", "CSS", "JavaScript"],
                github: "https://github.com/Jayniyi/JayFoodz-food-restaurant-",
                live: "https://jayniyi.github.io/JayFoodz-food-restaurant-/",
              },
              {
                img: "/agro.png",
                title: "Agro Tech",
                desc: "Platform for farmers to engage, share resources, and access tools.",
                tech: ["Vue", "CSS"],
                github: "https://github.com/Jayniyi/Ever-Green-agro-tech-.git",
                live: "https://jayniyi.github.io/Ever-Green-agro-tech-/#he",
              },
              {
                img: "/blade.png",
                title: "Barbing Website",
                desc: "Modern salon website showcasing services and booking.",
                tech: ["React", "Tailwind", "Booking"],
                github: "https://github.com/Jayniyi/BLADECRAFT",
                live: "https://bladecraft.netlify.app/about",
              },
              {
                img: "/cartheft.png",
                title: "Car Theft Management System",
                desc: "Web platform for managing vehicle and maintenance records.",
                tech: ["TypeScript", "React", "Tailwind", "Security"],
                github: "https://github.com/Jayniyi/CarShield.git",
                live: "https://carshieldprotection.netlify.app/",
              },
            ].map((proj, i) => (
              <Card
                key={i}
                className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 w-[320px] flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden">
                    <img
                      src={proj.img}
                      alt={proj.title}
                      className="object-cover h-full w-full"
                    />
                  </div>
                  <CardTitle className="text-cyber-primary">
                    {proj.title}
                  </CardTitle>
                  <CardDescription>{proj.desc}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tech.map((t, idx) => (
                      <Badge key={idx} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4 mr-2" /> GitHub
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" /> Live Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* CYBERSECURITY PROJECTS */}
        {activeTab === "cybersecurity" && (
          <div className="flex flex-col items-center justify-center text-center mt-12">
            <h3 className="text-2xl md:text-3xl font-semibold text-cyber-primary mb-6">
              Cybersecurity Portfolio
            </h3>
            <p className="text-lg text-muted-foreground max-w-xl mb-10">
              Explore my cybersecurity journey — from threat detection and SOC operations
              to ethical hacking and defense automation. See insights, labs, and updates
              from platforms like TryHackMe, BTLO, and Cisco Academy.
            </p>

            {/* Twitter + LinkedIn side by side */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 mb-12 w-full md:w-auto">
              <div className="flex-1 flex justify-center">
                <div className="bg-tech-dark border border-cyber-primary/30 rounded-xl shadow-md p-3 h-[420px] w-[350px] overflow-hidden">
                  <blockquote className="twitter-tweet" data-theme="dark">
                    <p lang="en" dir="ltr">
                      I earned my "Introduction to Microsoft Defender XDR threat protection" badge! 
                      Proud to celebrate this milestone in my cybersecurity journey.{" "}
                      <a href="https://twitter.com/MicrosoftLearn">@MicrosoftLearn</a>
                      <br />
                      <a href="https://twitter.com/Cyb_Dev_/status/1980219246815899726">October 20, 2025</a>
                    </p>
                  </blockquote>
                </div>
              </div>

              <div className="flex-1 flex justify-center">
                <iframe
                  src="https://www.linkedin.com/embed/feed/update/urn:li:share:7382096629874515968?collapsed=1"
                  width="350"
                  height="420"
                  className="rounded-xl border border-cyber-primary/30 shadow-md"
                  frameBorder="0"
                  allowFullScreen
                  title="LinkedIn Cybersecurity Post"
                ></iframe>
              </div>
            </div>

            {/* LinkedIn Embedded Posts */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full justify-center">
              {[
                "https://www.linkedin.com/embed/feed/update/urn:li:share:7382045386946818048?collapsed=1",
                "https://www.linkedin.com/embed/feed/update/urn:li:share:7381627059212824579?collapsed=1",
                "https://www.linkedin.com/embed/feed/update/urn:li:share:7381250791195447296?collapsed=1",
                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7376918468387889153?collapsed=1",
                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7374424906605862912?collapsed=1",
              ].map((src, i) => (
                <div
                  key={i}
                  className="bg-tech-dark border border-cyber-primary/30 rounded-xl shadow-md p-2 hover:border-cyber-primary/60 transition-all"
                >
                  <iframe
                    src={src}
                    width="100%"
                    height="550"
                    className="rounded-lg"
                    frameBorder="0"
                    allowFullScreen
                    title={`LinkedIn Post ${i + 1}`}
                  ></iframe>
                </div>
              ))}
            </div>

            {/* TryHackMe Badge */}
            <div className="mb-4 mt-7 w-full flex justify-center">
              <iframe
                src="https://tryhackme.com/api/v2/badges/public-profile?userPublicId=5432147"
                style={{
                  border: "none",
                  width: "380px",
                  height: "110px",
                }}
                title="TryHackMe Badge"
              ></iframe>
            </div>

            {/* 🧠 Live Cyber Dashboard */}
            <section className="py-12 px-6 bg-tech-dark border-t border-cyber-primary/20 mt-10 w-full">
              <h2 className="text-3xl font-bold text-cyber-primary mb-8 text-center">
                Live Cyber Dashboard
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Labs Section */}
                <Card className="bg-tech-surface border-cyber-primary/30 shadow-lg hover:border-cyber-primary/60 transition">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-cyber-primary">
                      <Shield className="h-5 w-5" /> Recent Security Labs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-left">
                      {labs.map((lab, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between bg-secondary/20 rounded-lg p-3 hover:bg-secondary/30 transition"
                        >
                          <div>
                            <p className="font-semibold text-foreground">
                              {lab.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {lab.platform} • {lab.date}
                            </p>
                          </div>
                          <Activity className="h-4 w-4 text-cyber-primary" />
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Cyber News */}
                <Card className="bg-tech-surface border-cyber-primary/30 shadow-lg hover:border-cyber-primary/60 transition">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-cyber-primary">
                      <Globe className="h-5 w-5" /> Latest Cyber Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {news.length > 0 ? (
                      <ul className="space-y-3 text-left">
                        {news.map((n, i) => (
                          <li
                            key={i}
                            className="border-b border-cyber-primary/20 pb-2 hover:text-cyber-primary transition"
                          >
                            <a
                              href={n.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium"
                            >
                              {n.title}
                            </a>
                            <p className="text-sm text-muted-foreground">
                              {new Date(n.pubDate).toLocaleDateString()}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="text-muted-foreground">
                        <p>⚠️ Beware of Phishing Links</p>
                        <p>🚫 Avoid connecting to Free Wi-Fi for sensitive actions</p>
                        <p>🔒 Always enable MFA on critical accounts</p>
                        <p className="mt-2 text-cyber-primary">
                          For more cybersecurity tips — visit my{" "}
                          <a
                            href="https://www.linkedin.com/in/obasan-joseph-3695bb37b"
                            className="underline hover:text-cyber-glow"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            LinkedIn
                          </a>
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
