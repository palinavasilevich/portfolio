import React from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import Image from "next/image";

import { FaExternalLinkAlt, FaGithub, FaGlobe } from "react-icons/fa";
import { RiOpenaiFill } from "react-icons/ri";

import {
  SiExpo,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiShadcnui,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiZod,
  SiReacthookform,
  SiPrisma,
  SiDocker,
  SiFastify,
  SiTypeorm,
  SiPostgresql,
} from "react-icons/si";
import { fadeIn } from "@/utils/motionVariants";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const icons: Record<string, React.ElementType> = {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiShadcnui,
  SiReactquery,
  SiNodedotjs,
  SiStyledcomponents,
  SiExpo,
  SiVite,
  SiRedux,
  SiMui,
  SiZod,
  SiReacthookform,
  SiOpenai: RiOpenaiFill,
  SiPrisma,
  SiFastify,
  SiTypeorm,
  SiDocker,
  SiPostgresql,
  default: FaGlobe,
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { imageUrl, title, description, technologies, githubLink, deployLink } =
    project;

  return (
    <motion.div
      variants={fadeIn({
        direction: "down",
        duration: 0.5,
        delay: index * 0.1,
      })}
      className="group relative rounded-xl overflow-hidden transition-colors-custom bg-white dark:bg-zinc-800/50 shadow-sm hover:shadow-md border border-gray-200 dark:border-zinc-700 flex flex-col"
    >
      <div className="relative overflow-hidden aspect-video">
        {deployLink ? (
          <a
            href={deployLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 block"
          >
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ) : (
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-col grow p-8">
        <div className="grow">
          <h3 className="text-2xl font-medium text-primary-dark dark:text-zinc-50 mb-4">
            {title}
          </h3>
          <p className="text-secondary dark:text-zinc-300 mb-6">
            {description}
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                title={tech.name}
                className="flex items-center gap-1"
              >
                {React.createElement(icons[tech.icon] || icons.default, {
                  className: "w-5 h-5 text-secondary dark:text-zinc-300",
                })}
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-700/50
                       text-secondary dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700/80
                       transition-colors"
            >
              <FaGithub className="w-5 h-5" />
              <span>GitHub</span>
            </a>
            {deployLink && (
              <a
                href={deployLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-700/50
                       text-secondary dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700/80
                       transition-colors"
              >
                <FaExternalLinkAlt className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
