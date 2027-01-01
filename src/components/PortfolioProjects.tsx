import projects from "../data/project.json";
import Nav from "../layouts/nav";
import { useTheme } from "../utils";


interface Project {
  title: string;
  desc: string;
  link_deploy: string;
  link_github: string;
  Programming_language: string;
  thumbnail: string;
}

function PortfolioProjects() {

  const {isLight} = useTheme();

  return (
    <div className={ isLight ? "bg-olive-300" : "dark min-h-screen bg-gray-900 text-white"}>

      <Nav />
      <section className={`py-20 px-4 min-h-screen ${isLight? "bg-olive-300" : "bg-gray-900"} `}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-white">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project: Project) => (
              <div
                key={project.title}
                className="group relative bg-gray-900/50 rounded-xl overflow-hidden backdrop-blur-sm border border-gray-800 text-white"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/40 to-transparent" />
                </div>

                <div className="p-6 flex flex-col">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>

                  <p className="text-gray-400 mb-4">{project.desc}</p>
                  <a
                    className="text-black mb-4 bg-indigo-300 rounded-sm max-w-fit px-2 hover:text-white"
                    href={project.link_deploy}
                  >
                    View Project
                  </a>
                  <a
                    className="text-black mb-4 bg-blue-300 rounded-sm max-w-fit px-2 hover:text-white"
                    href={project.link_github}
                  >
                    Github
                  </a>

                  <div className="flex flex-wrap gap-2">
                    {project.Programming_language.split(",").map(
                      (technology) => (
                        <span
                          key={technology}
                          className="text-sm px-3 py-1 bg-gray-800 rounded-full"
                        >
                          {technology}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PortfolioProjects;
