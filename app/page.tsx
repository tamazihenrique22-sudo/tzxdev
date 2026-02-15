"use client";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedBackground from "@/components/AnimatedBackground";
import { CustomButton, CustomOutlineButton } from "@/components/CustomButtons";
import TypewriterText from "@/components/TypewriterText";
import projetosData from "@/data/projetos.json";
import ProjectCard from "@/components/ProjectCard";
import {
  MessageCircle,
  Database,
  Bot,
  Zap,
  Settings,
  ArrowRight,
  Code2,
  Laptop,
  Target,
  Calendar,
  Rocket,
  Monitor,
  Flame,
  TrendingUp,
  BookOpen,
  Home,
  Briefcase,
  User,
  Star,
  Sparkles,
  Terminal,
} from "lucide-react";

interface Projeto {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  icon: string;
  color: string;
  status: string;
  github?: string;
  demo?: string;
  featured: boolean;
}

export default function CaioXPortfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [aboutHovered, setAboutHovered] = useState(false);

  const projetos: Projeto[] = projetosData.projetos;

  useEffect(() => {
    const stored = localStorage.getItem("activeSection");
    if (stored) setActiveSection(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("activeSection", activeSection);
  }, [activeSection]);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const skills = [
    {
      name: "JavaScript",
      level: 86,
      color: "bg-blue-500",
      icon: <Zap className="h-4 w-4" />,
    },
    {
      name: "TypeScript",
      level: 54,
      color: "bg-blue-600",
      icon: <Code2 className="h-4 w-4" />,
    },
    {
      name: "Node.js",
      level: 78,
      color: "bg-blue-400",
      icon: <Rocket className="h-4 w-4" />,
    },
    {
      name: "React",
      level: 46,
      color: "bg-cyan-500",
      icon: <Monitor className="h-4 w-4" />,
    },
    {
      name: "Discord.js",
      level: 92,
      color: "bg-indigo-500",
      icon: <Bot className="h-4 w-4" />,
    },
    {
      name: "Next.js",
      level: 58,
      color: "bg-slate-500",
      icon: <Monitor className="h-4 w-4" />,
    },
  ];

  const stats = [
    { label: "Anos", value: "2+", icon: <Calendar className="h-4 w-4" /> },
    { label: "Projetos", value: "28+", icon: <Rocket className="h-4 w-4" /> },
    { label: "Tecnologias", value: "8+", icon: <Laptop className="h-4 w-4" /> },
    { label: "Dedicação", value: "100%", icon: <Flame className="h-4 w-4" /> },
  ];

  const handleDiscordClick = () => {
    window.open(`https://discord.com/users/1204440643271786560`, "_blank");
  };

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-blue-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "CaioX Portfolio",
            url: "https://port-caiox.vercel.app",
            potentialAction: {
              "@type": "SearchAction",
              target:
                "https://port-caiox.vercel.app/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "CaioX",
            url: "https://port-caiox.vercel.app",
            sameAs: [
              "https://github.com/CaioXDeveloper",
              "https://discord.com/users/1204440643271786560",
            ],
            jobTitle: "Desenvolvedor Discord e Web",
            worksFor: {
              "@type": "Organization",
              name: "Freelancer",
            },
          }),
        }}
      />

      <AnimatedBackground mousePosition={mousePosition} />

      <div className="fixed inset-0 bg-gradient-to-br from-gray-950/95 via-black/85 to-blue-950/95 z-5"></div>

      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-blue-500/20">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div
              className={`text-xl sm:text-2xl font-bold font-orbitron transition-all duration-500 ease-in-out ${
                isLoaded
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
              onClick={() => scrollToSection("home")}
              style={{ cursor: "pointer" }}
            >
              <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                Caio
              </span>
              <span className="text-blue-400 inline-block hover:rotate-3 hover:scale-105 transition-all duration-200 ease-in-out">
                X
              </span>
            </div>

            <div
              className={`hidden md:flex space-x-6 lg:space-x-8 transition-all duration-500 ease-in-out delay-200 ${
                isLoaded
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-5 opacity-0"
              }`}
            >
              <button
                onClick={() => scrollToSection("home")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 font-medium ${
                  activeSection === "home"
                    ? "text-blue-400 bg-blue-500/15 shadow-md shadow-blue-500/20"
                    : "text-gray-300 hover:text-white hover:bg-blue-500/10"
                }`}
              >
                <Home className="h-4 w-4" />
                <span className="hidden lg:inline">Início</span>
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 font-medium ${
                  activeSection === "projects"
                    ? "text-blue-400 bg-blue-500/15 shadow-md shadow-blue-500/20"
                    : "text-gray-300 hover:text-white hover:bg-blue-500/10"
                }`}
              >
                <Briefcase className="h-4 w-4" />
                <span className="hidden lg:inline">Projetos</span>
              </button>
            </div>

            <CustomButton
              onClick={handleDiscordClick}
              className={`${isLoaded ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
              style={{ transitionDelay: "400ms" }}
            >
              <MessageCircle className="h-4 w-4 mr-0 sm:mr-2" />
              <span className="hidden sm:inline">Discord</span>
            </CustomButton>
          </div>
        </div>
      </nav>

      {activeSection === "home" && (
        <div className="pt-20 relative z-20">
          <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 min-h-[calc(100vh-80px)] flex items-center">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div
                className={`transition-all duration-700 ease-in-out ${
                  isLoaded
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-10 opacity-0"
                }`}
              >
                <div className="flex items-center gap-2 text-blue-400 text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 animate-fade-in-up font-jetbrains">
                  <Terminal className="h-4 w-4" />
                  <span>Desenvolvedor Full-Stack</span>
                  <Sparkles className="h-3 w-3" />
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 animate-scale-in delay-100 font-orbitron">
                  <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                    Caio
                  </span>
                  <span className="text-blue-400 inline-block hover:rotate-3 hover:scale-105 transition-all duration-200 ease-in-out">
                    X
                  </span>
                </h1>

                <div className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed max-w-2xl animate-fade-in-up delay-200 min-h-[3rem]">
                  <TypewriterText
                    text="Desenvolvedor especializado em criar bots para Discord e aplicações web modernas."
                    speed={10}
                  />{" "}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-12 sm:mb-16 animate-slide-up delay-300">
                  <CustomButton
                    onClick={() => scrollToSection("projects")}
                    className="group"
                  >
                    <Briefcase className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Ver Projetos
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
                  </CustomButton>

                  <CustomOutlineButton onClick={handleDiscordClick}>
                    <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Contato
                  </CustomOutlineButton>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`text-center p-3 sm:p-4 bg-white/5 rounded-xl border border-blue-500/10 hover:border-blue-400/30 transition-all duration-300 ease-in-out hover:scale-105 backdrop-blur-sm group animate-fade-in-up cursor-pointer hover:bg-white/10`}
                      style={{
                        transitionDelay: `${300 + index * 50}ms`,
                      }}
                    >
                      <div className="flex justify-center mb-2 text-blue-400 group-hover:scale-110 transition-all duration-200 ease-in-out">
                        {stat.icon}
                      </div>
                      <div className="text-lg sm:text-xl font-bold text-white mb-1 font-orbitron group-hover:text-blue-400 transition-colors duration-200 ease-in-out">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-400 font-inter group-hover:text-gray-300 transition-colors duration-200 ease-in-out">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`flex justify-center mt-8 lg:mt-0 transition-all duration-700 ease-in-out delay-300 ${
                  isLoaded
                    ? "translate-x-0 opacity-100"
                    : "translate-x-10 opacity-0"
                }`}
              >
                <Card className="bg-white/5 border-blue-500/20 w-full max-w-sm rounded-xl hover:border-blue-400/40 transition-all duration-300 ease-in-out hover:scale-105 backdrop-blur-xl group animate-fade-in-up delay-400 cursor-pointer hover:bg-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-300 flex items-center gap-2 font-inter group-hover:text-white transition-colors duration-200 ease-in-out">
                        <Target className="h-3 w-3 group-hover:scale-110 transition-transform duration-200 ease-in-out" />
                        Disponível para projetos
                      </span>
                    </div>

                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2 font-orbitron group-hover:text-blue-400 transition-colors duration-200 ease-in-out">
                        <Bot className="h-6 w-6 text-blue-400 group-hover:scale-110 transition-transform duration-200 ease-in-out" />
                        Discord Bots
                      </h3>
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-200 ease-in-out">
                        <Star className="h-4 w-4 text-yellow-400 group-hover:scale-110 transition-transform duration-200 ease-in-out" />
                        Especialista
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          icon: <Rocket className="h-4 w-4" />,
                          value: "28+",
                          label: "Projetos",
                        },
                        {
                          icon: <Zap className="h-4 w-4" />,
                          value: "Esp.",
                          label: "Discord.js",
                        },
                        {
                          icon: <Database className="h-4 w-4" />,
                          value: "16+",
                          label: "Sistemas",
                        },
                        {
                          icon: <Calendar className="h-4 w-4" />,
                          value: "2 Anos",
                          label: "Experiência",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="text-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200 ease-in-out hover:scale-105 group/stat cursor-pointer"
                        >
                          <div className="flex justify-center mb-2 text-blue-400 group-hover/stat:scale-110 transition-all duration-200 ease-in-out">
                            {item.icon}
                          </div>
                          <div className="text-sm font-bold font-orbitron group-hover/stat:text-blue-400 transition-colors duration-200 ease-in-out">
                            {item.value}
                          </div>
                          <div className="text-xs text-gray-400 font-inter group-hover/stat:text-gray-300 transition-colors duration-200 ease-in-out">
                            {item.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 flex items-center gap-3 animate-slide-in-left font-orbitron">
              <User className="h-6 w-6 sm:h-7 sm:w-7 text-blue-400" />
              Sobre Mim
            </h2>
            <Card
              className={`bg-white/5 border-blue-500/20 rounded-xl transition-all duration-300 ease-in-out backdrop-blur-xl animate-slide-in-right delay-100 cursor-pointer group transform-gpu will-change-transform will-change-opacity
            ${aboutHovered ? "scale-[1.01] bg-white/10 shadow-lg shadow-blue-500/20" : "hover:scale-[1.005]"}`}
              onMouseEnter={() => setAboutHovered(true)}
              onMouseLeave={() => setAboutHovered(false)}
            >
              <CardContent className="p-6 sm:p-8 relative overflow-hidden">
                <div className="relative z-10">
                  <p
                    className={`text-gray-300 leading-relaxed text-base sm:text-lg font-inter transition-all duration-300 ease-in-out ${
                      aboutHovered ? "text-white" : ""
                    }`}
                  >
                    Olá! Sou o{" "}
                    <span
                      className={`font-bold font-orbitron transition-all duration-200 ease-in-out ${
                        aboutHovered ? "text-blue-400" : "text-blue-300"
                      }`}
                    >
                      CaioX
                    </span>
                    , desenvolvedor apaixonado por criar soluções inovadoras
                    para Discord. Especializo-me no desenvolvimento de bots
                    funcionais e intuitivos, sempre utilizando as melhores
                    práticas e tecnologias mais atuais.
                  </p>
                  <br />
                  <p
                    className={`text-gray-300 leading-relaxed text-base sm:text-lg font-inter transition-all duration-300 ease-in-out ${
                      aboutHovered ? "text-white" : ""
                    }`}
                  >
                    Com ampla experiência na API do Discord, estou
                    constantemente me atualizando sobre novas funcionalidades e
                    possibilidades da plataforma. Minha paixão é transformar
                    ideias complexas em código limpo e funcional.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 flex items-center gap-3 animate-slide-in-left font-orbitron">
              <Settings className="h-6 w-6 sm:h-7 sm:w-7 text-blue-400" />
              Habilidades
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {skills.map((skill, index) => (
                <Card
                  key={skill.name}
                  className={`bg-white/5 border-blue-500/20 rounded-xl transition-all duration-300 ease-in-out hover:scale-[1.01] backdrop-blur-xl group animate-fade-in-up cursor-pointer hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/20 hover:border-blue-400/60 transform-gpu will-change-transform will-change-opacity`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-medium flex items-center gap-2 text-sm sm:text-base font-jetbrains group-hover:text-white transition-colors duration-200 ease-in-out">
                        <span className="text-blue-400 group-hover:scale-105 transition-transform duration-200 ease-in-out">
                          {skill.icon}
                        </span>
                        {skill.name}
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-blue-400 font-orbitron group-hover:scale-105 transition-transform duration-200 ease-in-out">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden group-hover:bg-gray-600/40 transition-colors duration-200 ease-in-out">
                      <div
                        className={`${skill.color} h-3 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:brightness-110`}
                        style={{
                          width: isLoaded ? `${skill.level}%` : "0%",
                          transitionDelay: `${400 + index * 100}ms`,
                        }}
                      ></div>
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-xs text-gray-400 flex items-center gap-1 font-inter group-hover:text-gray-300 transition-colors duration-200 ease-in-out">
                        {skill.level >= 80 ? (
                          <>
                            <Flame className="h-3 w-3 text-orange-400 group-hover:scale-105 transition-transform duration-200 ease-in-out" />
                            Avançado
                          </>
                        ) : skill.level >= 60 ? (
                          <>
                            <TrendingUp className="h-3 w-3 text-blue-400 group-hover:scale-105 transition-transform duration-200 ease-in-out" />
                            Intermediário
                          </>
                        ) : (
                          <>
                            <BookOpen className="h-3 w-3 text-green-400 group-hover:scale-105 transition-transform duration-200 ease-in-out" />
                            Aprendendo
                          </>
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 flex items-center justify-center gap-3 animate-scale-in font-orbitron">
                <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
                Vamos criar algo incrível?
              </h2>
              <p className="text-gray-400 mb-8 text-base sm:text-lg animate-fade-in-up delay-100 font-inter">
                Entre em contato comigo pelo Discord para discutirmos seu
                próximo projeto
              </p>
              <CustomButton
                onClick={handleDiscordClick}
                className="group animate-fade-in-up delay-200 hover:shadow-xl hover:shadow-blue-500/30"
              >
                <MessageCircle className="h-5 w-5 mr-2 group-hover:scale-105 transition-transform duration-200 ease-in-out" />
                <span className="font-orbitron">Fale comigo no Discord</span>
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
              </CustomButton>
            </div>
          </section>
        </div>
      )}

      {activeSection === "projects" && (
        <div className="pt-20 relative z-20">
          <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 flex items-center gap-3 animate-slide-in-left font-orbitron">
              <Briefcase className="h-6 w-6 sm:h-7 sm:w-7 text-blue-400" />
              Meus Projetos
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {projetos.map((projeto, index) => (
                <ProjectCard key={projeto.id} projeto={projeto} index={index} />
              ))}
            </div>
          </section>
        </div>
      )}

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 md:hidden animate-slide-up">
        <div className="flex gap-2 bg-black/80 backdrop-blur-md rounded-full p-2 border border-blue-500/20">
          <button
            onClick={() => scrollToSection("home")}
            className={`p-3 rounded-full transition-all duration-200 ease-in-out hover:scale-105 ${
              activeSection === "home"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <Home className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className={`p-3 rounded-full transition-all duration-200 ease-in-out hover:scale-105 ${
              activeSection === "projects"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <Briefcase className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
