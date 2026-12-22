
"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const galleryImages = selectedProject
    ? selectedProject.images?.length
      ? selectedProject.images
      : [selectedProject.image]
    : [];

  function openProject(project) {
    setSelectedProject(project);
    setActiveImage(0);
  }

  function closeProject() {
    setSelectedProject(null);
    setActiveImage(0);
  }

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-24 bg-[#F3F5F7] py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">

          {/* Section heading */}
          <div className="mb-14">
            <SectionHeading
              kicker="Our work"
              title="Projects that speak for themselves"
              intro="Explore some of our construction and engineering projects, showcasing our commitment to quality, dependable delivery and practical solutions."
            />
          </div>

          {/* Project cards */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const imageCount = project.images?.length || 1;

              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => openProject(project)}
                  className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#246FA8]/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47736] ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  {/* Project image */}
                  <div
                    className={`relative overflow-hidden bg-[#172B40] ${
                      index === 0 ? "h-72 sm:h-96" : "h-64"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} - ${project.category}`}
                      fill
                      sizes={
                        index === 0
                          ? "(min-width: 640px) 66vw, 100vw"
                          : "(min-width: 1024px) 33vw, 50vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#172B40]/80 via-transparent to-transparent" />

                    {/* Image count */}
                    <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-[#172B40]/75 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                      <span aria-hidden="true">▧</span>
                      {imageCount} {imageCount === 1 ? "Photo" : "Photos"}
                    </span>

                    {/* Category */}
                    <span className="absolute bottom-5 left-5 rounded-full bg-[#F47736] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                      {project.category}
                    </span>
                  </div>

                  {/* Project information */}
                  <div className="flex items-center justify-between gap-3 p-5 sm:p-6">
                    <div>
                      <h3 className="text-lg font-bold text-[#172B40] transition-colors group-hover:text-[#246FA8]">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {project.location}
                      </p>
                    </div>

                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#246FA8]/10 text-lg text-[#246FA8] transition-all group-hover:bg-[#F47736] group-hover:text-white">
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Project gallery modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10243A]/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} project gallery`}
          onClick={closeProject}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F47736]">
                  {selectedProject.category}
                </span>

                <h2 className="mt-1 text-lg font-bold text-[#172B40] sm:text-xl">
                  {selectedProject.title}
                </h2>

                <p className="text-sm text-slate-500">
                  {selectedProject.location}
                </p>
              </div>

              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project gallery"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-xl text-[#172B40] transition hover:bg-[#F47736] hover:text-white"
              >
                ×
              </button>
            </div>

            {/* Main gallery image */}
            <div className="relative h-[45vh] min-h-64 bg-[#172B40] sm:h-[55vh]">
              <Image
                src={galleryImages[activeImage]}
                alt={`${selectedProject.title} - photograph ${activeImage + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />

              {/* Previous image */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage(
                        (activeImage - 1 + galleryImages.length) %
                          galleryImages.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-[#172B40] shadow-lg transition hover:bg-[#F47736] hover:text-white"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage(
                        (activeImage + 1) % galleryImages.length
                      )
                    }
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-[#172B40] shadow-lg transition hover:bg-[#F47736] hover:text-white"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {/* Gallery thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto border-t border-slate-200 p-4">
                {galleryImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View photograph ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      activeImage === index
                        ? "border-[#F47736]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Image position */}
            <div className="border-t border-slate-100 px-5 py-3 text-center text-xs font-medium text-slate-500">
              Photograph {activeImage + 1} of {galleryImages.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
