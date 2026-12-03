import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FileCode2,
  Github,
  Grid,
  Monitor,
  Play,
  Presentation,
  Smartphone,
  Video,
  X,
} from 'lucide-react';

import ProjectCover from './ProjectCover';
import { categoryLabels, getProjectPreviews } from './portfolioData';

const ProjectDetailModal = ({ project, onClose }) => {
  const [mediaIndex, setMediaIndex] = useState(0);
  const [viewMode, setViewMode] = useState('desktop');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const screenshots = getProjectPreviews(project);
  const videoUrl = project?.video ?? null;
  const hasVideo = Boolean(videoUrl);

  const mediaItems = [
    ...screenshots.map((screenshot) => ({ type: 'image', ...screenshot })),
    ...(hasVideo
      ? [
          {
            type: 'video',
            src: videoUrl,
            label: 'Promotional Video',
            thumbnail: project.videoThumbnail,
          },
        ]
      : []),
  ];

  const totalMedia = mediaItems.length;
  const activeMedia = mediaItems[mediaIndex] ?? null;
  const activeIsVideo = activeMedia?.type === 'video';

  const goToPrevious = useCallback(() => {
    if (!totalMedia) return;
    setMediaIndex((previous) => (previous - 1 + totalMedia) % totalMedia);
  }, [totalMedia]);

  const goToNext = useCallback(() => {
    if (!totalMedia) return;
    setMediaIndex((previous) => (previous + 1) % totalMedia);
  }, [totalMedia]);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'ArrowLeft') goToPrevious();
      if (event.key === 'ArrowRight') goToNext();
      if (event.key === 'Escape') onClose();
    },
    [goToPrevious, goToNext, onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!project) return null;

  const pitchDeckUrl = project.pitchDeck ? `/pitch-decks/${project.pitchDeck}` : null;

  const selectMedia = (index) => {
    const item = mediaItems[index];
    setMediaIndex(index);
    if (item?.type === 'image') {
      setViewMode(item.device === 'mobile' ? 'mobile' : 'desktop');
    } else {
      setViewMode('desktop');
    }
    setIsVideoPlaying(false);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {categoryLabels[project.category]}
            </p>
            <h2 className="mt-1.5 truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {totalMedia > 1 && (
              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-zinc-900 p-1">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`rounded-lg p-2 transition-colors ${
                    viewMode === 'desktop' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Desktop view"
                  aria-label="Desktop view"
                >
                  <Monitor size={16} />
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`rounded-lg p-2 transition-colors ${
                    viewMode === 'mobile' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Mobile view"
                  aria-label="Mobile view"
                >
                  <Smartphone size={16} />
                </button>
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`rounded-lg p-2 transition-colors ${
                    viewMode === 'gallery' ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Gallery view"
                  aria-label="Gallery view"
                >
                  <Grid size={16} />
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-zinc-900 p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              aria-label="Close project details"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {viewMode === 'gallery' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {mediaItems.map((item, index) => (
                <button
                  key={`${item.type}-${item.src}-${index}`}
                  onClick={() => selectMedia(index)}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-zinc-900 transition-colors hover:border-white/25"
                  aria-label={`View ${item.label || `media ${index + 1}`}`}
                >
                  <img
                    src={item.type === 'video' ? item.thumbnail || screenshots[0]?.src : item.src}
                    alt={item.label || `${project.title} media ${index + 1}`}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                    loading="lazy"
                  />
                  {item.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                      <span className="rounded-full border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                        <Play size={24} className="text-white" fill="currentColor" />
                      </span>
                    </span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2.5 pt-8 text-left text-xs font-medium text-white">
                    {item.label || `View ${index + 1}`}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div>
              <div
                className={`relative mx-auto overflow-hidden rounded-xl border border-white/10 bg-zinc-900 ${
                  viewMode === 'mobile' ? 'aspect-[9/19.5] max-w-[260px]' : 'aspect-video w-full'
                }`}
              >
                {activeIsVideo ? (
                  <video
                    src={activeMedia.src}
                    poster={activeMedia.thumbnail || screenshots[0]?.src}
                    controls
                    className="h-full w-full"
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    preload="metadata"
                  />
                ) : activeMedia ? (
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.label || `${project.title} screenshot`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProjectCover project={project} />
                )}

                {!activeIsVideo && !isVideoPlaying && totalMedia > 1 && (
                  <>
                    <button
                      onClick={goToPrevious}
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-zinc-950/80 p-2 text-zinc-300 backdrop-blur-sm transition-colors hover:bg-zinc-800 hover:text-white"
                      aria-label="Previous media"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={goToNext}
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/10 bg-zinc-950/80 p-2 text-zinc-300 backdrop-blur-sm transition-colors hover:bg-zinc-800 hover:text-white"
                      aria-label="Next media"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {activeMedia && (
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
                    <span className="truncate rounded-md border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {activeMedia.label}
                    </span>
                    <span className="shrink-0 rounded-md bg-zinc-800 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      {activeIsVideo ? 'Video' : activeMedia.device === 'mobile' ? 'Mobile' : 'Desktop'}
                    </span>
                  </div>
                )}
              </div>

              {totalMedia > 1 && (
                <div className="mt-3 flex justify-center gap-2">
                  {mediaItems.map((item, index) => (
                    <button
                      key={`${item.type}-${item.src}-${index}`}
                      onClick={() => selectMedia(index)}
                      className={`relative h-10 w-16 overflow-hidden rounded-md border transition-colors ${
                        index === mediaIndex
                          ? 'border-white ring-1 ring-white/30'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                      aria-label={`View ${item.label || `media ${index + 1}`}`}
                    >
                      {item.type === 'video' ? (
                        <span className="flex h-full w-full items-center justify-center bg-zinc-900 text-zinc-300">
                          <Video size={16} />
                        </span>
                      ) : (
                        <img src={item.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-5">
            <div className="sm:col-span-3">
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <FileCode2 size={16} className="text-zinc-500" />
                Description
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
            </div>

            <div className="sm:col-span-2">
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <Code2 size={16} className="text-zinc-500" />
                Tech Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.features && (
            <div>
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <Award size={16} className="text-zinc-500" />
                Key Features
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-zinc-800"
              >
                <Github size={16} /> View Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {pitchDeckUrl && (
              <a
                href={pitchDeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-zinc-800"
              >
                <Presentation size={16} /> Pitch Deck
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
