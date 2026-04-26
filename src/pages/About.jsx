function About() {
  return (
    <section id="about" className="bg-[#d5d5df] py-24 px-12">

      <h2 className="text-[30px] text-black text-center mb-10">
        About Me
      </h2>

      <div className="flex gap-10">

        {/* LEFT SIDE - YOUR ORIGINAL DESCRIPTION */}
        <div className="flex-1 text-black text-[18px] leading-7">
          <p>
            I am currently a final-year student at the University of Sri Jayewardenepura, 
            pursuing a BA (Hons) in Information Technology. I have a strong passion for 
            UI/UX design, where I enjoy creating fresh and innovative digital experiences. 
            Alongside design, I am exploring Full Stack Development to bring my creative 
            ideas to life through functional and user-friendly applications.
            <br /><br />
            I thrive on combining creativity with technology, constantly learning and 
            experimenting to craft designs and applications that are both visually 
            appealing and practical.
          </p>
        </div>

        {/* VERTICAL LINE */}
        <div className="w-[2px] bg-[#262543]"></div>

        {/* RIGHT SIDE - SKILLS */}
        <div className="flex-1">
          <h4 className="text-black mb-4">Technical Skills</h4>

          <div className="grid grid-cols-3 gap-5">

            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">React</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">MongoDB</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">Express</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">Java</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">Figma</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">Git</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">HTML</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">CSS</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">SQL</div>
            <div className="bg-[#1A1A2E] text-white p-4 rounded text-center">Python</div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;