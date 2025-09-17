import { useGSAP } from "@gsap/react";
import ClipPathTitle from "../components/ClipPathTitle";
import gsap from "gsap";

const BenefitSection = () => {
  useGSAP(() => {
    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
      },
    });

    revealTl
      .to(".benefit-section .first-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .second-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .third-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .fourth-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });

  return (
    <section className="benefit-section">
      <div className="container mx-auto pt-20">
        <div className="col-center">
          <p>
            Why to choose us: <br />
            Because We are an
          </p>

          <div className="mt-20 col-center">
            <ClipPathTitle
              title={"Affordable"}
              color={"#222123"}
              bg={"#e3f9f6"}
              className={"first-title"}
              borderColor={"#00e6c3"}
            />
            <ClipPathTitle
              title={"Personalized Care"}
              color={"#0090ff"}
              bg={"#fff"}
              className={"second-title"}
              borderColor={"#0090ff"}
            />
            <ClipPathTitle
              title={"Your Health, Our Priority"}
              color={"#fff"}
              bg={"#00e6c3"} // Brand green
              className={"third-title"}
              borderColor={"#00e6c3"}
            />
            <ClipPathTitle
              title={"Care at Your Pace"}
              color={"#222123"}
              bg={"#e3f9f6"} // Light blue/green
              className={"fourth-title"}
              borderColor={"#00e6c3"}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;
