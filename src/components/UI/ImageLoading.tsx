import { useState } from "react";

interface ImageLoadingProps {
  src: string;
  placeholder: string;
  alt: string;
}

const ImageLoading: React.FC<ImageLoadingProps> = ({
  src,
  placeholder,
  alt,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-[250px] h-[250px] mx-4 relative">
      <img
        src={placeholder}
        alt={alt}
        style={{
          width: "375px",
          filter: "blur(5px)",
          transition: "opacity 0.5s ease-out",
          opacity: isLoaded ? 0 : 1,
        }}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "375px",
          position: "absolute",
          top: 0,
          left: 0,
          borderRadius: "15px",
          transition: "opacity 0.5s ease-out",
          opacity: isLoaded ? 1 : 0,
        }}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};

export default ImageLoading;
