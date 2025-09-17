import { useGSAP } from "@gsap/react";
import { setupInstructions } from "../constants";
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const SetupSlider = () => {
  const sliderRef = useRef();

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1500}px`,
          scrub: true,
          pin: true,
        },
      });

      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1500}px`,
        ease: "power1.inOut",
      });
    }

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });

    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<"
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<"
      );
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {setupInstructions.map((setup) => (
          <div
            key={setup.name}
            className={`relative z-30 lg:w-[32vw] w-80 lg:h-max md:w-[70vw] md:h-[40vh] h-max flex-none flex flex-col items-center justify-between bg-white/90 rounded-3xl shadow-xl border border-[var(--color-secondary)] p-6 mx-4 ${setup.rotation}`}
            style={{ minWidth: "320px", maxWidth: "420px" }}
          >
            <img
              src={`/images/${setup.image}.png`}
              alt={setup.title}
              className="rounded-2xl object-cover w-full h-full mb-4 shadow-md"
              style={{ background: "#f6fcff" }}
            />
            <div className="flex flex-col gap-7 h-max">
            <h1 className="text-primary text-2xl font-bold text-center ">
              {setup.title}
            </h1>
            <p className="text-center text-base font-sans text-gray-700 leading-snug">
              {setup.description}
            </p>
            </div>
          
          </div>
        ))}
      </div>
    </div>
  );
};

export default SetupSlider;
