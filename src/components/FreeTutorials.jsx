import React from "react";
import { useTranslation } from "react-i18next";

function FreeTutorials() {
  const { t } = useTranslation();

  const tutorials = [
    { title: t("tut_1_title"), desc: t("tut_1_desc") },
    { title: t("tut_2_title"), desc: t("tut_2_desc") },
    { title: t("tut_3_title"), desc: t("tut_3_desc") },
    { title: t("tut_4_title"), desc: t("tut_4_desc") },
  ];

  return (
    <div className="max-w-[1680px] mx-auto max-lg:px-2 mt-10">
      {/* Tutorial List */}
      <div>
        <h2 className="text-[#000] text-3xl sm:text-[33.7px] font-bold not-italic sm:leading-[42px] sm:tracking-[1.102px] mb-10">
          {t("tutorials_title")}
        </h2>
        <div className="space-y-5 sm:space-y-[30px]">
          {tutorials.map((item, i) => (
            <div key={i}>
              <span className="text-[#03BCFC] text-lg sm:text-[22.5px] font-bold not-italic sm:leading-[28px] sm:tracking-[0.33px]">
                {item.title}{" "}
              </span>
              <span className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.33px]">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Logo + Quote */}
      <div className="flex flex-col items-center text-center">
        <div className="my-10 sm:my-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="92"
            viewBox="0 0 106 122"
            fill="none"
            className="md:w-[90px] md:h-[104px] xl:w-[106px] xl:h-[122px]"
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
              d="M106 -9.15527e-05V36.8068H93.7506V12.2556H12.2075V82.1331L37.6687 98.7102L37.7095 98.7521L49.9181 106.684V121.373L37.7095 113.442L37.6687 113.4L0 88.8069V-9.15527e-05H106Z"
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
        <p
          className="text-[#424242] text-center text-xl sm:text-[28px] font-normal not-italic sm:leading-[35px] sm:tracking-[0.301px] mb-5"
        >
          {t("quote")}
        </p>
      </div>

      {/* Services Button */}
      <div className="flex flex-col gap-3">
        <button
          className="flex md:h-[80px] py-3 sm:py-[16px] px-[10px] justify-center items-center gap-[10px] self-stretch rounded-[10px] border border-solid border-[#565656] text-[#565656] text-lg sm:text-[21.6px] font-normal not-italic leading-[24px] tracking-[0.338px] hover:bg-[#565656] hover:text-white transition-all duration-300"
        >
          {t("services")}
        </button>
      </div>
    </div>
  );
}

export default FreeTutorials;
