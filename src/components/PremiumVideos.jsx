import React from "react";
import { useTranslation } from "react-i18next";
import {
  Dear1Svg,
  Dear2Svg,
  Dear3Svg,
  Dear4Svg,
  Dear5Svg,
} from "../components/svg";

function PremiumVideos() {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-black my-20">
      {/* Premium Header */}
      <section className="sm:h-[476px] py-10 sm:py-[80px] bg-[#03BCFC]">
        <div className="max-w-[1730px] mx-auto flex text-center flex-col justify-center items-center">
          <h2 className="text-[#FFF] text-center text-3xl md:text-[53.8px] font-bold not-italic md:leading-[66px] md:tracking-[1.261px] mb-5 sm:mb-10">
            {t("premium_title")}
          </h2>
          <p className="text-[#FFF] text-center text-xl sm:text-[28px] font-medium not-italic sm:leading-[38px] sm:tracking-[0.684px] mb-5">
            {t("premium_p1")}
          </p>
          <p className="text-[#FFF] text-center text-lg sm:text-[22px] font-normal not-italic sm:leading-[38px] sm:tracking-[1.354px]">
            {t("premium_p2")}
          </p>
        </div>
      </section>

      {/* Patreon + FAQ */}
      <section className="max-w-[1680px] max-2xl:px-2 mx-auto my-20 flex flex-col lg:flex-row gap-7 md:gap-5">
        {/* Left - Patreon Card */}
        <div className="flex-col">
          <div className="bg-[#4F4F4F] 2xl:h-[629px] 2xl:w-[812px] flex flex-col items-center justify-center text-center border-[9px] border-[#03BCFC] p-4">
            <div className="mb-[56px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="122"
                height="131"
                viewBox="0 0 122 131"
                fill="none"
              >
                <path
                  d="M30.7228 130.882C30.7228 130.882 7.7339 135.516 1.3238 86.7495C-5.08729 37.9824 12.1547 9.738 45.0913 2.45648C73.7026 -3.86919 100.574 1.79454 116.489 22.0955C131.837 41.6713 113.03 76.3979 85.9019 79.0507C82.7632 79.3576 79.6656 80.0276 76.7891 81.3184C71.645 83.6293 64.5446 88.1657 60.9517 96.4582C53.4184 113.843 47.7437 130.882 30.7228 130.882Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="text-[#FCFCFC] text-center text-3xl sm:text-5xl 2xl:text-[68px] font-bold not-italic 2xl:leading-[86px] 2xl:tracking-[2.258px]">
              PROFESSIONAL
              <br />
              GUIDE
            </h3>
            <h3 className="text-[#03BCFC] text-3xl sm:text-5xl 2xl:text-[68px] font-bold not-italic leading-[86px] tracking-[2.258px]">
              FOR ARTISTS
            </h3>
          </div>
          <div className="mt-10">
            <button className="flex py-3 sm:py-[24px] px-[10px] justify-center items-center gap-[10px] self-stretch rounded-[10px] bg-[#565656] hover:bg-[#9B9B9B] w-full transition-all duration-300 text-[#FFF] sm:text-[19.3px] font-normal not-italic leading-[24px] tracking-[0.302px]">
              {t("join_btn")}
            </button>
          </div>
        </div>

        {/* Right - FAQ + Discord */}
        <div className="space-y-6 sm:space-y-10">
          {[1, 2, 3].map((num) => (
            <div key={num}>
              <h3 className="text-[#000] text-3xl sm:text-[38.12px] font-bold not-italic sm:leading-[47px] sm:tracking-[1.266px] mb-5 sm:mb-[30px]">
                {t(`faq_${num}_title`)}
              </h3>
              <p className="text-[#000] text-lg sm:text-[23.4px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.594px]">
                {t(`faq_${num}_desc`)}
              </p>
            </div>
          ))}
          <div>
            <h3 className="text-[#000] text-3xl sm:text-[38.12px] font-bold not-italic sm:leading-[47px] sm:tracking-[1.266px] mb-5 sm:mb-[30px]">
              {t("discord_title")}
            </h3>
            <p className="text-[#000] text-lg sm:text-[23.4px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.594px] max-w-[830px]">
              {t("discord_desc")}
            </p>
          </div>
        </div>
      </section>

      {/* Deer Images Row */}
      <section className="max-w-[1677px] mx-auto px-2 2xl:px-[120px]">
        <div className="flex justify-between items-end">
          {[Dear1Svg, Dear2Svg, Dear3Svg, Dear4Svg, Dear5Svg].map(
            (Svg, idx) => (
              <div
                key={idx}
              >
                <Svg />
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

export default PremiumVideos;
