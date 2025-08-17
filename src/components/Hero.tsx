import Typewriter from "typewriter-effect";

const Hero = () => {
  return (
    <div
      id="hero"
      style={{
        background: "url('/b-w-grad.gif') no-repeat center/cover fixed",
        backgroundSize: "cover",
      }}
      className="relative w-full min-h-[100svh] text-text font-poppins font-medium text-4xl sm:text-5xl flex items-center justify-center"
    >
      {/* resume button bottom center absolute */}

      <div className="static sm:absolute top-[220px] right-24 mb-[100px] sm:mb-[0px] flex flex-col items-start justify-center gap-4">
        <div className="text-start">Anirudh Sharma</div>

        <div className="text-3xl sm:text-4xl text-start">
          I'm{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            <Typewriter
              options={{
                strings: ["a Developer", "a Designer", "an Engineer"],
                autoStart: true,
                loop: true,
              }}
            />
            <span className={`type-writer`}></span>
          </span>
        </div>
        <div className="absolute bottom-16 left-0 right-0 sm:static flex items-center justify-center gap-6">
          <a
            href="https://drive.google.com/drive/folders/1A2z9tb216_lsPJ7vs6DUp2rUTN3dM4d6?usp=sharing"
            target="_blank"
            className="border border-primary flex items-center gap-6 text-primary hover:text-white hover:bg-primary transition-all ease duration-300 py-2 px-4 rounded-full text-lg sm:text-xl mx-auto sm:mx-0 left-[150px] sm:mt-6"
          >
            Resume
            <svg
              className="w-6 h-6"
              viewBox="0 0 77 77"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M38.5 12.625H12.625C10.3375 12.625 8.1437 13.5337 6.5262 15.1512C4.9087 16.7687 4 18.9625 4 21.25V64.375C4 66.6625 4.9087 68.8563 6.5262 70.4738C8.1437 72.0913 10.3375 73 12.625 73H55.75C58.0375 73 60.2313 72.0913 61.8488 70.4738C63.4663 68.8563 64.375 66.6625 64.375 64.375V38.5M34.1875 42.8125L73 4M73 4H51.4375M73 4V25.5625"
                stroke="currentColor"
                strokeWidth="6.63"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
