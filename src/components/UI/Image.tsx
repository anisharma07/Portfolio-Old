import { useState, useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

interface ImageWithLazyLoadAndBlurProps {
  src: string;
  placeholder: string;
  alt: string;
  className?: string; // Optional prop
  href?: string; // Optional prop
}
interface TiltNode extends HTMLAnchorElement {
  vanillaTilt?: {
    destroy: () => void;
  };
}

const ImageWithLazyLoadAndBlur: React.FC<ImageWithLazyLoadAndBlurProps> = ({
  src,
  placeholder,
  alt,
  className,
  href,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const tiltRef = useRef<TiltNode>(null);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 25,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
      });

      return () => {
        tiltRef.current?.vanillaTilt?.destroy();
      };
    }
  }, []);

  return (
    <a
      href={href}
      ref={tiltRef}
      className={className}
      style={{ position: "relative" }}
    >
      <img
        src={placeholder}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(20px)",
          transition: "opacity 0.5s ease-out",
          opacity: isLoaded ? 0 : 1,
        }}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "opacity 0.5s ease-out",
          opacity: isLoaded ? 1 : 0,
          borderRadius: "20px",
        }}
        onLoad={() => setIsLoaded(true)}
      />
    </a>
  );
};

export default ImageWithLazyLoadAndBlur;
