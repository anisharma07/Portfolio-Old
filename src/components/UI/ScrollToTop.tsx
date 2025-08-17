import { Link } from "react-scroll";

const ScrollToTop = () => {
  return (
    <Link
      activeClass="active remove-at-top"
      to={"hero"}
      spy={true}
      smooth={true}
      duration={250}
      containerId="containerElement"
      className="fixed bottom-12 right-2 sm:right-6 z-[10000] scroll-to-top rounded-full p-4 w-[30px] h-[30px] bg-primary text-white cursor-pointer"
    >
      <svg
        className="absolute abc-svg left-0 top-2 right-0 text-center m-auto w-[16px] transition-all duration-200 ease"
        viewBox="0 0 26 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14.1111 1.41034C13.4565 0.75568 12.3951 0.75568 11.7404 1.41034L1.07214 12.0786C0.417479 12.7333 0.417479 13.7947 1.07214 14.4493C1.7268 15.104 2.78821 15.104 3.44287 14.4493L12.9258 4.96643L22.4087 14.4493C23.0634 15.104 24.1248 15.104 24.7794 14.4493C25.4341 13.7947 25.4341 12.7333 24.7794 12.0786L14.1111 1.41034ZM14.6021 24.8857L14.6021 2.5957L11.2494 2.5957L11.2494 24.8857L14.6021 24.8857Z"
          fill="white"
        />
      </svg>
    </Link>
  );
};

export default ScrollToTop;
