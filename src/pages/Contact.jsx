function Contact() {
  return (
    <section className="bg-[#d5d5df] py-20 text-center">

      <h2 className="text-black text-[30px]">Contact Me</h2>

      <div className="bg-[#19183B] text-white p-10 rounded-xl mt-10 w-[90%] max-w-[800px] mx-auto">

        <p className="mb-3">📱 WhatsApp: +94 76 004 7549</p>

        <p className="mb-3">
          Email: piyumisenevirathna85@gmail.com
        </p>

        <p className="mb-3">
          LinkedIn: 
          <a 
            href="https://www.linkedin.com/in/piyumi-senevirathna" 
            target="_blank" 
            className="text-blue-300 ml-2"
          >
            View Profile
          </a>
        </p>

        <p>
          GitHub:
          <a 
            href="https://github.com/Piyumi85" 
            target="_blank" 
            className="text-blue-300 ml-2"
          >
            My GitHub
          </a>
        </p>

      </div>

      {/* FOOTER MESSAGE */}
      <p className="mt-8 text-gray-700">
        I'm always open to new opportunities and collaborations 🚀
      </p>

    </section>
  );
}

export default Contact;