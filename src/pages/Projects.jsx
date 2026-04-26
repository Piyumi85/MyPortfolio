import { useState } from "react";

import Dashboard from "../assets/Dashboard.png";
import Water from "../assets/Water.png";
import cozycorner from "../assets/cozycorner.png";
import WonderLK from "../assets/WonderLK.png";
import Icomputers from "../assets/Icomputers.png";

const projects = [
  {
    id: 1,
    title: "Power BI Dashboard",
    image: Dashboard,
    tech: ["Power BI", "Data Analysis"],
  },
  {
    id: 2,
    title: "Water App",
    image: Water,
    tech: ["React Native"],
    video: "/videos/Waterapp.mp4",
    code: "https://github.com/Piyumi85/Water-intake-app",
  },
  {
    id: 3,
    title: "Cozy Corner Website",
    image: cozycorner,
    tech: ["WordPress"],
    video: "/videos/cozycorner.mp4",
  },
  {
    id: 4,
    title: "WonderLK UI",
    image: WonderLK,
    tech: ["Figma"],
    video: "/videos/Wonderlk.mp4",
    code: "https://www.figma.com/design/bvlO8QNNCm14hGVfH0PVLp/Untitled?node-id=0-1&t=MQ8XVr9l1Nc7u6K5-1",
  },
  {
    id: 5,
    title: "Computer Web Site (Ongoing)",
    image: Icomputers,
    tech: ["React","MongoDB","Express","React","Node.js"],
    code: "https://github.com/Piyumi85/i-computers-backend",
  },
];

function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="bg-[#262543] py-20 px-10 text-center">

      <h2 className="text-white text-[30px] mb-10">My Projects</h2>

      <div className="grid grid-cols-3 gap-6">

        {projects.map((p) => (
          <div key={p.id} className="bg-[#dad9d9] rounded-xl p-4 shadow">

            {/* IMAGE */}
            <img
              src={p.image}
              className="w-full h-[180px] object-cover rounded"
            />

            <h3 className="text-black mt-3">{p.title}</h3>

            {/* TECH */}
            <div className="mt-2">
              {p.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-200 px-2 py-1 m-1 rounded inline-block"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="flex gap-2 mt-4">

              {/* VIDEO BUTTON */}
              {p.video && (
                <button
                  onClick={() => setActiveVideo(p.video)}
                  className="flex-1 bg-blue-500 text-white px-3 py-2 rounded"
                >
                  Watch Demo
                </button>
              )}

              {/* CODE / FIGMA BUTTON */}
              {p.code && (
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1"
                >
                  <button className="w-full bg-black text-white px-3 py-2 rounded">
                    Source Code
                  </button>
                </a>
              )}

            </div>

          </div>
        ))}

      </div>

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setActiveVideo(null)}
        >

          <div
            className="bg-white p-4 rounded w-[90%] max-w-[800px]"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1"
            >
              X
            </button>

            {/* VIDEO (FIXED FOR LANDSCAPE + PORTRAIT) */}
            <div className="w-full max-h-[80vh] flex items-center justify-center bg-black rounded">

              <video
                controls
                autoPlay
                className="max-w-full max-h-[80vh] object-contain"
              >
                <source src={activeVideo} type="video/mp4" />
              </video>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}

export default Projects;