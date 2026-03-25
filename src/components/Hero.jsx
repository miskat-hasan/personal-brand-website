import React from "react";
import { useTranslation } from "react-i18next";

function Hero() {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-black">
      {/* Top Hero */}
      <section className="bg-[#F1F1F1] text-center py-8 px-4 md:py-10 2xl:pt-[91px] 2xl:pb-[96px] md:px-10 lg:px-20 xl:px-40">
        <div className="max-w-[1072px] mx-auto">
          <h1 className="text-[#000] text-4xl sm:text-5xl xl:text-[62.7px] font-semibold xl:font-bold xl:leading-[77px] xl:tracking-[3.521px] xl:flex items-center gap-5 justify-center mb-10">
            {/* <div className="rotate-180 text-[#000] text-[62.7px] font-normal italic-none leading-[77px] tracking-[3.521px]">
              !
            </div>{" "} */}
            {t("hero_title")}
            {/* <div className="text-[#000] text-[62.7px] font-normal italic-none leading-[77px] tracking-[3.521px]">
              !
            </div> */}
          </h1>

          <p className="text-[#696969] text-center text-xl sm:text-[22px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.387px] mb-[22px]">
            {t("hero_sub")}
          </p>

          <p className="text-[#494949] text-[20px] font-bold not-italic leading-[25px] tracking-[0.84px]">
            {t("hero_quote")}
          </p>
        </div>
      </section>

      {/* Video + Welcome */}
      <section className="max-w-[1680px] my-[80px] max-lg:px-2 mx-auto  flex flex-col lg:flex-row gap-6 lg:gap-[20px]">
        {/* YouTube Video */}
        <div className="w-full lg:w-1/2">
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
        <div className="w-full lg:w-1/2 space-y-5">
          <h2 className="text-[#03BCFC] text-4xl sm:text-[40px] font-bold not-italic sm:leading-[46px] sm:tracking-[1.68px]">
            {t("welcome_title")}
          </h2>

          <p className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.527px]">
            {t("welcome_p1")}
          </p>

          <p className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.527px]">
            {t("welcome_p2")}
          </p>

          <p className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.527px]">
            {t("welcome_p3")}
          </p>

          <p className="text-[#03BCFC] text-[24px] font-bold not-italic leading-[33px] tracking-[0.703px]">
            {t("welcome_link")}
          </p>

          <p className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.527px]">
            {t("welcome_p4")}
          </p>
          <div className="pt-5">
            <button
              className="flex py-3 sm:py-[16px] px-[10px] justify-center items-center gap-[10px] self-stretch rounded-[10px] bg-[#565656] w-full text-[#FFF] text-[19.3px] font-normal not-italic leading-[24px] tracking-[0.302px] hover:bg-[#9B9B9B] transition-all duration-300"
            >
              {t("subscribe")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
