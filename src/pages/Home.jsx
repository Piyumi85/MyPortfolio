import profile from "../assets/Profile.jpeg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section id="home" className="flex items-center justify-center min-h-screen bg-[#262543] px-10">

      {/* LEFT */}
      <div className="flex-1 pl-[100px]">
        <h1 className="text-[40px] text-white">
          Hello, I'm Piyumi Senevirathna <br /> from Sri Lanka
        </h1>

        <p className="text-[18px] text-white mt-4 max-w-[500px]">
          Aspiring Full-Stack Developer | UI/UX Design Enthusiast
        </p>

        <div className="mt-6 flex gap-5">
            <Link
                to="/contact"
                className="px-6 py-3 bg-[#708993] text-white rounded transition duration-300 hover:bg-[#5f7c86]"
            >
                Contact Me
            </Link>

            <a
                href="/CV.pdf"
                download
                className="px-6 py-3 border border-[#708993] text-[#708993] rounded transition duration-300 hover:bg-[#708993] hover:text-white"
            >
                Download CV
            </a>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex-1 flex justify-center">
        <img
          src={profile}
          className="w-[400px] h-[500px] rounded-full object-cover shadow-lg"
        />
      </div>

    </section>
  );
}

export default Home;