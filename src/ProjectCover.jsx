import { Code2, Cpu, Globe, Server, Smartphone } from 'lucide-react';
import { categoryLabels } from './portfolioData';

const categoryIcons = {
  web: Globe,
  app: Smartphone,
  system: Server,
  analysis: Cpu,
};

const ProjectCover = ({ project }) => {
  const Icon = categoryIcons[project.category] ?? Code2;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-zinc-950">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-[0.12]`} />
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/80 text-white">
          <Icon size={24} />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            {categoryLabels[project.category]} / Preview
          </p>
          <p className="mt-1 max-w-md text-base font-medium tracking-tight text-white">
            {project.title}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCover;
