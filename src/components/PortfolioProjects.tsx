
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
          <h2 className="text-3xl font-bold mb-12 text-center dark:text-white text-black ">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project: Project) => (
              <div
                key={project.title}
                className="group relative dark:bg-gray-900/50 bg-[#F0E6D6]  rounded-xl overflow-hidden backdrop-blur-sm border border-gray-800 dark:text-white text-black"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t dark:from-gray-900 dark:via-gray-900/40 from-[#3B3028] via-[#3B3028]/50 to-transparent" />
                </div>

                <div className="p-6 flex flex-col">
                  <h3 className="text-xl font-bold mb-2 dark:text-white text-[#302820]">{project.title}</h3>

                  <p className="dark:text-gray-400 mb-4 text-[#776B5D]">{project.desc}</p>
                  <a
                    className="text-black mb-4 dark:bg-indigo-300 bg-[#879276] rounded-sm max-w-fit px-2 hover:text-white"
                    href={project.link_deploy}
                  >
                    View Project
                  </a>
                  <a
                    className="dark:text-black text-[#302820] mb-4 dark:bg-blue-300 bg-[#D2C3AC] rounded-sm max-w-fit px-2 hover:text-white"
                    href={project.link_github}
                  >
                    Github
                  </a>

                  <div className="flex flex-wrap gap-2">
                    {project.Programming_language.split(",").map(
                      (technology) => (
                        <span
                          key={technology}
                          className="text-sm px-3 py-1 dark:bg-gray-800 bg-[#E2D7C5] text-[#554839] dark:text-white rounded-full"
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