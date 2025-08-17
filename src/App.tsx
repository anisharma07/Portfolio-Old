import { useState, useEffect } from "react";
import {
  About,
  Contact,
  Hero,
  SideMenu,
  Projects,
  Resume,
  // Skills,
} from "./components";
import { Element } from "react-scroll";
import MenuToggleBtn from "./components/UI/MenuToggleBtn";
import Loader from "./components/UI/Loader";
import ScrollToTop from "./components/UI/ScrollToTop";
import Footer from "./components/Footer";
import HorizontalBar from "./components/HorizontalBar";

function App() {
  const [isLoaded, setIsLoaded] = useState(true);
  const [menuActive, setMenuActive] = useState(false);
  const [barActive, setBarActive] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(false);
    }, 3000);
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };
  const closeMenu = () => {
    setMenuActive(false);
  };
  const activateBar = () => {
    setBarActive(!barActive);
  };

  return isLoaded ? (
    <Loader />
  ) : (
    <div
      className={` h-[100vh] relative flex items-center w-full bg-background font-poppins`}
    >
      <ScrollToTop />
      <button
        className="fixed top-5 right-1 sm:right-6 text-text-light cursor-pointer z-[1000] rounded-full p-[10px] bg-primary block lg:hidden"
        onClick={activateBar}
      >
        <MenuToggleBtn isActive={barActive} />
      </button>

      {/* <HorizontalBar /> */}
      {barActive && <HorizontalBar />}
      <div
        className={`overlay fixed top-0 left-0 w-[200%] z-[10] h-[100dvh] ${
          menuActive ? "block" : "hidden"
        } bg-[#1e1e1e4a]`}
        onClick={toggleMenu}
      ></div>
      <SideMenu isActive={menuActive} closeBtn={closeMenu} />
      <Element
        id="containerElement"
        className={`${
          menuActive ? "overflow-hidden" : "overflow-auto"
        } ml-0 lg:ml-[320px] w-full h-full transition-all duration-300 ease-in-out`}
        name="containerElement"
      >
        <Element name="hero" className="element">
          <Hero />
        </Element>
        <Element name="about" className="element">
          <About />
        </Element>
        <Element name="resume" className="element">
          <Resume />
        </Element>
        <Element name="projects" className="element">
          <Projects />
        </Element>
        <Element name="contact" className="element">
          <Contact />
        </Element>
        <Element name="footer" className="element">
          <Footer />
        </Element>
      </Element>
    </div>
  );
}

export default App;
