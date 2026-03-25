import React from "react";
import { useTranslation } from "react-i18next";

function Hero() {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-black">
      {/* Top Hero */}
      <section className="bg-[#F1F1F1] text-center py-8 px-4 md:py-10 2xl:pt-[91px] 2xl:pb-[96px] md:px-10 lg:px-20 xl:px-40">
        <div className="max-w-[1072px] mx-auto">
          <h1 className="text-[#000] text-[62.7px] font-bold leading-[77px] tracking-[3.521px] flex items-center gap-5 justify-center mb-10">
            {/* <div className="rotate-180 text-[#000] text-[62.7px] font-normal italic-none leading-[77px] tracking-[3.521px]">
              !
            </div>{" "} */}
            {t("hero_title")}
            {/* <div className="text-[#000] text-[62.7px] font-normal italic-none leading-[77px] tracking-[3.521px]">
              !
            </div> */}
          </h1>

          <p className="text-[#696969] text-center text-[22px] font-normal not-italic leading-[38px] tracking-[0.387px] mb-[22px]">
            {t("hero_sub")}
          </p>

          <p className="text-[#494949] text-[20px] font-bold not-italic leading-[25px] tracking-[0.84px]">
            {t("hero_quote")}
          </p>
        </div>
      </section>

      {/* Video + Welcome */}
      <section className="max-w-[1680px] mt-[80px] mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col md:flex-row gap-6 md:gap-[20px]">
        {/* YouTube Video */}
        <div className="w-full md:w-1/2">
          <div className="aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Intro Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Welcome Text */}
        <div className="w-full md:w-1/2 space-y-5">
          <h2 className="text-[#03BCFC] text-[40px] font-bold not-italic leading-[46px] tracking-[1.68px]">
            {t("welcome_title")}
          </h2>

          <p className="text-[#000] text-[22.5px] font-normal not-italic leading-[38px] tracking-[0.527px]">
            {t("welcome_p1")}
          </p>

          <p
            className="text-[#000] text-[22.5px] font-normal not-italic leading-[38px] tracking-[0.527px]"
          >
            {t("welcome_p2")}
          </p>

          <p
            className="text-[#000] text-[22.5px] font-normal not-italic leading-[38px] tracking-[0.527px]"
          >
            {t("welcome_p3")}
          </p>

          <p
            className="text-[#03BCFC] text-[24px] font-bold not-italic leading-[33px] tracking-[0.703px]"
          >
            {t("welcome_link")}
          </p>

          <p
            className="text-[#000] text-[22.5px] font-normal not-italic leading-[38px] tracking-[0.527px]"
          >
            {t("welcome_p4")}
          </p>

          <button
            className="w-full bg-white border mt-[40px] border-black text-black text-xs md:text-sm font-bold uppercase tracking-widest py-2 md:py-3 hover:bg-[#4F4F4F] hover:text-white hover:border-[#4F4F4F] transition-all duration-200"
            style={{
              borderRadius: "10px",
              fontFamily: "Montserrat",
              fontWeight: 400,
              fontSize: "19.3px",
              lineHeight: "24px",
              letterSpacing: "1.56%",
            }}
          >
            {t("subscribe")}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Hero;
