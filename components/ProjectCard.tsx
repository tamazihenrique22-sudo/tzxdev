"use client";

import type React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CustomOutlineButton } from "./CustomButtons";
import {
  Github,
  ExternalLink,
  Star,
  Shield,
  DollarSign,
  Monitor,
  Music,
  Ticket,
  Globe,
  Bot,
  FileText,
  ShoppingCart,
  AlertOctagon,
  Clock,
  Activity,
  Calendar,
  Database,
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

interface ProjectCardProps {
  projeto: Projeto;
  index: number;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Shield: <Shield className="h-5 w-5" />,
  DollarSign: <DollarSign className="h-5 w-5" />,
  Monitor: <Monitor className="h-5 w-5" />,
  Music: <Music className="h-5 w-5" />,
  Ticket: <Ticket className="h-5 w-5" />,
  Globe: <Globe className="h-5 w-5" />,
  Bot: <Bot className="h-5 w-5" />,
  FileText: <FileText className="h-5 w-5" />,
  ShoppingCart: <ShoppingCart className="h-5 w-5" />,
  AlertOctagon: <AlertOctagon className="h-5 w-5" />,
  Clock: <Clock className="h-5 w-5" />,
  Activity: <Activity className="h-5 w-5" />,
  Calendar: <Calendar className="h-5 w-5" />,
  Database: <Database className="h-5 w-5" />,
};

export default function ProjectCard({ projeto, index }: ProjectCardProps) {
  return (
    <Card
      className={`bg-white/5 border-blue-500/20 rounded-xl transition-all duration-300 ease-in-out group backdrop-blur-xl animate-fade-in-up cursor-pointer relative overflow-hidden transform-gpu will-change-transform will-change-opacity
    hover:scale-[1.02] hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 hover:border-blue-400/40`}
      style={{
        transitionDelay: `${index * 50}ms`,
      }}
    >
      <div
        className={`absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-cyan-500/10 transition-opacity duration-300 ease-in-out group-hover:opacity-100 opacity-0`}
      />

      <CardContent className="p-4 sm:p-6 relative z-10">
        <div
          className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-jetbrains transition-all duration-300 ease-in-out ${
            projeto.status === "Concluído"
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
          } group-hover:scale-105`}
        >
          <div className="flex items-center gap-1">
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                projeto.status === "Concluído"
                  ? "bg-green-400"
                  : "bg-yellow-400"
              }`}
            />
            {projeto.status}
          </div>
        </div>

        {projeto.featured && (
          <div
            className={`absolute top-2 left-2 transition-all duration-300 ease-in-out group-hover:scale-110`}
          >
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 drop-shadow-sm" />
          </div>
        )}

        <div className="flex items-center gap-3 mb-4 mt-6">
          <div
            className={`p-3 rounded-xl ${projeto.color} bg-blue-500/10 transition-all duration-300 ease-in-out relative transform-gpu will-change-transform group-hover:scale-110 group-hover:shadow-md group-hover:shadow-blue-500/20`}
          >
            <span className="relative z-10">{iconMap[projeto.icon]}</span>
          </div>
          <div className="flex-1">
            <h3
              className={`text-base sm:text-lg font-bold font-orbitron transition-all duration-300 ease-in-out group-hover:text-blue-400 group-hover:translate-x-1`}
            >
              {projeto.title}
            </h3>

            <div
              className={`h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 ease-in-out group-hover:w-full group-hover:opacity-100 w-0 opacity-0`}
            />
          </div>
        </div>

        <div className="mb-4 relative overflow-hidden">
          <p
            className={`text-gray-400 text-sm leading-relaxed font-inter transition-all duration-300 ease-in-out group-hover:text-gray-300`}
          >
            <span className="group-hover:hidden">{projeto.description}</span>
            <span className="hidden group-hover:block">
              {projeto.longDescription}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {projeto.technologies.map((tech, techIndex) => (
            <Badge
              key={tech}
              variant="secondary"
              className={`bg-white/10 text-gray-300 text-xs rounded-xl transition-all duration-200 ease-in-out backdrop-blur-sm border border-blue-500/20 font-jetbrains
              group-hover:scale-105 group-hover:bg-blue-600/20 group-hover:text-white group-hover:border-blue-400/40`}
              style={{
                transitionDelay: `${techIndex * 30}ms`,
              }}
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          {projeto.github && (
            <CustomOutlineButton
              className={`flex-1 transition-all duration-300 ease-in-out`}
              onClick={() => window.open(projeto.github, "_blank")}
            >
              <Github
                className={`h-3 w-3 mr-1 transition-transform duration-300 ease-in-out group-hover:scale-105`}
              />
              <span className="text-xs">Código</span>
            </CustomOutlineButton>
          )}
          {projeto.demo && (
            <CustomOutlineButton
              className={`flex-1 transition-all duration-300 ease-in-out`}
              onClick={() => window.open(projeto.demo, "_blank")}
            >
              <ExternalLink
                className={`h-3 w-3 mr-1 transition-transform duration-300 ease-in-out group-hover:scale-105`}
              />
              <span className="text-xs">Demo</span>
            </CustomOutlineButton>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
