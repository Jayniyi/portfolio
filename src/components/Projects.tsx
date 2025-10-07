import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Plus } from "lucide-react";

const Projects = () => {
  return (
    <section className="py-20 px-6 bg-tech-surface" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
            Projects & Demos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work and technical skills
          </p>
        </div>

        {/* Projects as flex cards with images */}
        <div className="flex flex-wrap gap-8 justify-center">
          {/* Example Project Card 1 */}
          <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
            <CardHeader>
              <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                <img src="/tictactoe.png" alt="Tic Tac Toe" className="object-cover h-full w-full" />
              </div>
              <CardTitle className="text-cyber-primary">Tic Tac Toe Game</CardTitle>
              <CardDescription>
                Fun browser game built with React.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Css</Badge>
              <Badge variant="secondary">Game</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                 <a href="https://github.com/Jayniyi/x-and-o"> GitHub</a>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                 <a href="https://ttic-tacc-toe.netlify.app/">Live Demo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          {/* Example Project Card 2 */}
          <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
            <CardHeader>
              <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                <img src="/kudaclone.png" alt="Kuda Clone" className="object-cover h-full w-full" />
              </div>
              <CardTitle className="text-cyber-primary">Kuda Clone</CardTitle>
              <CardDescription>
                Extension for counting, built for productivity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Html</Badge>
                <Badge variant="secondary">Css</Badge>
                <Badge variant="secondary">Bulma</Badge>
                <Badge variant="secondary">Finance</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  <a href="https://github.com/Jayniyi/kuda-clone">Kuda Clone</a>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  <a href="https://lucky-lebkuchen-e9fd1a.netlify.app/">Live Demo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          {/* Example Project Card 3 */}
          <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
            <CardHeader>
              <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                <img src="/public\Jayfoodz.png" alt="Kuda Clone" className="object-cover h-full w-full" />
              </div>
              <CardTitle className="text-cyber-primary">Jayniyi Food Website</CardTitle>
              <CardDescription>
                Modern food ordering platform with beautiful UI.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Html</Badge>
                 <Badge variant="secondary">Css</Badge>
                  <Badge variant="secondary">Javasscript</Badge>
                <Badge variant="secondary">Food</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  <a href="https://github.com/Jayniyi/JayFoodz-food-restaurant-">Git Hub</a>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                 <a href="https://jayniyi.github.io/JayFoodz-food-restaurant-/">Live Demo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          {/* Student Engagement Platform Card */}
          <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
            <CardHeader>
              <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                <img src="/agro.png" alt="Student Engagement Platform" className="object-cover h-full w-full" />
              </div>
              <CardTitle className="text-cyber-primary">agro tech</CardTitle>
              <CardDescription>
                Platform for farmers to engage, share resources, and access agricultural tools.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Vue</Badge>
                <Badge variant="secondary">css</Badge>
                {/* <Badge variant="secondary"></Badge> */}
                {/* <Badge variant="secondary"></Badge> */}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  <a href="https://github.com/Jayniyi/Ever-Green-agro-tech-.git">GitHub</a>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  <a href="https://jayniyi.github.io/Ever-Green-agro-tech-/#he">Live Demo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          {/* Barbing Website Card */}
          <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
            <CardHeader>
              <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                <img src="/blade.png" alt="Barbing Website" className="object-cover h-full w-full" />
              </div>
              <CardTitle className="text-cyber-primary">Barbing Website</CardTitle>
              <CardDescription>
                Modern website for a barbing salon, showcasing services and booking options.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Tailwind</Badge>
                <Badge variant="secondary">Booking</Badge>
                <Badge variant="secondary">Salon</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  <a href="https://github.com/Jayniyi/BLADECRAFT">GitHub</a>
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  <a href="https://bladecraft.netlify.app/about">Live Demo</a>
                </Button>
              </div>
            </CardContent>
          </Card>
            {/* Example Project Card 6 */}
            <Card className="bg-tech-dark border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 group w-[320px]">
              <CardHeader>
                <div className="flex items-center justify-center h-32 bg-secondary/50 rounded-lg mb-4 overflow-hidden group-hover:bg-cyber-primary/10 transition-colors">
                  <img src="/cartheft.png" alt="Project Six" className="object-cover h-full w-full" />
                </div>
                <CardTitle className="text-cyber-primary">car theft Management system</CardTitle>
                <CardDescription>
                  The Car Management System is a web-based platform designed to help users efficiently manage vehicle information, maintenance schedules, and service records. 
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">typescript</Badge>
                  <Badge variant="secondary">react</Badge>
                  <Badge variant="secondary">tailwind</Badge>
                  <Badge variant="secondary">security</Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Github className="h-4 w-4 mr-2" />
                    <a href="https://github.com/Jayniyi/CarShield.git">GitHub</a>
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    <a href="https://carshieldprotection.netlify.app/">Live Demo</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
      
    </section>
  );
};

export default Projects;