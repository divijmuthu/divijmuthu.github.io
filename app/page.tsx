import Sidebar from "@/components/Sidebar";
import ProjectCard from "@/components/ProjectCard";
import ExperienceCard from "@/components/ExperienceCard";
import Highlights from "@/components/Highlights";
import MediaReviewsSection from "@/components/MediaReviewsSection";
import TechnicalBooksSection from "@/components/TechnicalBooksSection";
import SectionHeading from "@/components/SectionHeading";
import AmbientProvider, { SkyBand, SeigaihaBackdrop } from "@/components/AmbientBackground";
import { content } from "@/data/content";

export default function Home() {
  return (
    <AmbientProvider>
      <div className="relative min-h-screen">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-stretch">
          {/* Left Column - Sidebar */}
          <Sidebar />

          {/* Right Column - sky band + scrollable content */}
          <main className="relative flex min-w-0 flex-1 flex-col lg:w-2/3 xl:w-3/4">
            <SeigaihaBackdrop />
            <div className="relative z-[1] flex flex-col flex-1">
            <SkyBand />
            <div className="flex-1 -mt-2 px-6 pb-6 pt-0 lg:px-12 lg:pb-12">
          {/* About Me Section */}
          <section
            id="about"
            className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
          >
            <SectionHeading>About Me</SectionHeading>
            <div className="item-card p-5">
              <div className="text-base leading-relaxed text-foreground">
                <p className="mb-4">{content.aboutMe.greeting}</p>
                <ul className="space-y-3">
                  {content.aboutMe.points.map((point) => (
                    <li key={point} className="flex items-start">
                      <span className="mr-2" aria-hidden>
                        ➣
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Highlights Section */}
          <section
            id="highlights"
            className="mb-12 section-gradient rounded-2xl border-t-transparent p-8 shadow-lg backdrop-blur-sm"
          >
            <SectionHeading>Highlights</SectionHeading>
            <Highlights highlights={content.highlights} />
          </section>

          {/* Experience Section (Internships) */}
          <section
            id="experience"
            className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
          >
            <SectionHeading>Experience</SectionHeading>
            <div>
              {content.experiences.map((experience, idx) => (
                <ExperienceCard key={idx} experience={experience} />
              ))}
            </div>
          </section>

          {/* Publications Section */}
          <section
            id="publications"
            className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
          >
            <SectionHeading>Publications</SectionHeading>
            <div>
              {content.research.map((project, idx) => (
                <ProjectCard key={idx} project={project} showVenue />
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section
            id="projects"
            className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
          >
            <SectionHeading>Projects</SectionHeading>
            <div>
              {content.projects.map((project, idx) => (
                <ProjectCard key={idx} project={project} />
              ))}
            </div>
          </section>

          {content.technicalBooks && content.technicalBooks.length > 0 && (
            <TechnicalBooksSection books={content.technicalBooks} />
          )}

          {content.mediaReviews && content.mediaReviews.length > 0 && (
            <MediaReviewsSection reviews={content.mediaReviews} />
          )}
            </div>
            </div>
          </main>
        </div>
      </div>
    </AmbientProvider>
  );
}

