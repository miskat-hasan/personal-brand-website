import React from "react";
import { useTranslation } from "react-i18next";

function AboutMe() {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-black">
      {/* Who I Am */}
      <section className="bg-[#F1F1F1]">
        <div className="max-w-[1416px] max-xl:px-2 mx-auto pt-[50.542px] pb-[43.46px] flex flex-col items-center justify-center text-center">
          <h2 className="text-[#000] text-4xl font-semibold md:text-[56.6px] md:font-normal not-italic md:leading-[77px] md:tracking-[3.178px] mb-5 md:mb-10">
            {t("who_title")}
          </h2>
          <p className="text-[#696969] text-center text-lg md:text-[27.5px] font-normal not-italic md:leading-[38px] md:tracking-[0.483px]">
            {t("who_desc")}
          </p>

          {/* Contact Button */}
          <div className="mt-10 sm:mt-[62px]">
            <button className="flex min-w-[200px] md:w-[300px] 2xl:w-[546px] md:h-[80px] py-3 md:py-[16px] px-[10px] justify-center items-center gap-[10px] rounded-[10px] bg-transparent text-[#565656] hover:bg-[#565656] hover:text-[#FFF] md:text-[23.1px] font-normal not-italic md:leading-[24px] md:tracking-[0.361px] border-[2px] border-solid border-[#565656] transition-all duration-300">
              {t("contact")}
            </button>
          </div>
        </div>
      </section>

      {/* Gumroad Section */}
      <section className="max-w-[1680px] max-xl:px-2 mx-auto my-10 sm:my-20 flex flex-col lg:flex-row gap-6 md:gap-5">
        {/* Left - Text */}
        <div className="w-full lg:w-1/2">
          <p className="text-[#000] text-center text-lg sm:text-[23.4px] font-normal not-italic md:leading-[38px] md:tracking-[0.234px] mb-5 sm:mb-10">
            {t("gumroad_p1")}
          </p>
          <p className="text-[#000] text-center sm:text-[21.1px] font-normal not-italic md:leading-[38px] md:tracking-[0.211px] mb-10">
            "{t("gumroad_p2")}"
          </p>

          <h3 className="text-[#000] text-3xl sm:text-[38.2px] font-semibold sm:font-bold not-italic md:leading-[77px] md:tracking-[2.145px]">
            {t("gumroad_includes")}
          </h3>

          <div className="space-y-5 sm:space-y-10 mt-[22px] text-sm md:leading-relaxed">
            {[1, 2, 3].map((num) => (
              <p key={num}>
                <span className="text-[#03BCFC] text-lg sm:text-[24.2px] font-semibold sm:font-bold not-italic md:leading-[38px] md:tracking-[0.484px]">
                  {t(`gum_${num}_title`)}
                </span>
                <span className="text-[#000] text-lg sm:text-[24.2px] font-normal not-italic md:leading-[38px] md:tracking-[0.484px]">
                  {t(`gum_${num}_desc`)}
                </span>
              </p>
            ))}
          </div>
        </div>

        {/* Right - Gumroad Card */}
        <div className="w-full lg:w-1/2 flex flex-col gap-10">
  
          <div className="bg-[#4F4F4F] 2xl:h-[629px] 2xl:w-[812px] flex flex-col items-center justify-center text-center border-[9px] border-[#03BCFC] p-4">
            <h3 className="text-[#FCFCFC] text-center text-3xl md:text-[70.7px] font-semibold md:font-bold not-italic md:leading-[86px] md:tracking-[2.347px]">
              {t("gumroad_btn")}
            </h3>
            <span className="text-[#03BCFC] text-2xl max-md:mt-5 md:text-[50.7px] font-normal not-italic md:leading-[86px] md:tracking-[1.683px]">
              {t("gumroad_click")}
            </span>
          </div>
          {/* Buy Button */}
          <button className="flex py-3 sm:py-[24px] px-[10px] justify-center items-center gap-[10px] self-stretch rounded-[10px] bg-[#565656] text-[#FFF] text-[19.3px] font-normal not-italic md:leading-[24px] md:tracking-[0.302px] hover:bg-[#9B9B9B] transition-all duration-300">
            {t("buy")}
          </button>
        </div>
      </section>

      {/* Bottom Deer Icon */}
      <div className="flex flex-col items-center text-center mb-10 sm:mb-20">
        <div className="">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="92"
            md="100"
            xl="106"
            viewBox="0 0 106 122"
            fill="none"
          >
            <path
              d="M65.2281 18.5081H87.6267V30.7638H69.4217L68.2478 31.9373V98.7957L56.0414 106.77V121.458H55.9995V27.7404L65.2281 18.5081Z"
              fill="#474747"
            />
            <path
              d="M68.2485 98.1879V112.833L56.041 120.809V106.162L68.2485 98.1879Z"
              fill="#474747"
            />
            <path
              d="M49.918 27.6987V106.685L37.7094 98.7518L37.6687 98.7111V31.8967L36.4936 30.763H18.3723V18.5083H40.7302L49.918 27.6987Z"
              fill="#474747"
            />
            <path
              d="M49.9181 106.078V120.766L37.7094 112.834L37.6687 112.793V98.1035L37.7094 98.1454L49.9181 106.078Z"
              fill="#474747"
            />
            <path
              d="M106 0V36.8068H93.7506V12.2556H12.2075V82.1331L37.6687 98.7102L37.7095 98.7521L49.9181 106.684V121.373L37.7095 113.442L37.6687 113.4L0 88.8069V0H106Z"
              fill="#474747"
            />
            <path
              d="M106 49.062V88.8064L68.2893 113.441H68.2485L56.041 121.458V106.77L68.2485 98.7957L68.2893 98.7527L93.7505 82.1337V49.062H106Z"
              fill="#474747"
            />
            <path
              d="M87.6703 36.8069V78.8166L75.4209 86.7917V36.8069H87.6703Z"
              fill="#474747"
            />
            <path
              d="M18.2932 36.8069V78.8166L30.5426 86.7917V36.8069H18.2932Z"
              fill="#474747"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
