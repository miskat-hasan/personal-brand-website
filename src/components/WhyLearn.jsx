import React from "react";
import { useTranslation } from "react-i18next";

function WhyLearn() {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-black">
      <section className="max-w-[1680px] max-sm:px-2 mx-auto">
        <h2 className="text-[#000] text-[33px] font-bold not-italic leading-[42px] tracking-[0.902px] mb-6 sm:mb-10">
          {t("why_title")}
        </h2>

        <div className="space-y-5 sm:space-y-[30px]">
          <p className="text-[#03BCFC] text-lg sm:text-[22.5px] font-bold not-italic sm:leading-[38px] sm:tracking-[0.33px]">
            <span>{t("why_1_title")}</span>
            <span className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.33px]">
              {t("why_1_desc")}
            </span>
          </p>

          <p className="text-[#03BCFC] text-lg sm:text-[22.5px] font-bold not-italic sm:leading-[38px] sm:tracking-[0.33px]">
            <span>{t("why_2_title")}</span>
            <span className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.33px]">
              {t("why_2_desc")}
            </span>
          </p>

          <p className="text-[#03BCFC] text-lg sm:text-[22.5px] font-bold not-italic sm:leading-[38px] sm:tracking-[0.33px]">
            <span>{t("why_3_title")}</span>
            <span className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.33px]">
              {t("why_3_desc")}
            </span>
          </p>

          <p className="text-[#03BCFC] text-lg sm:text-[22.5px] font-bold not-italic sm:leading-[38px] sm:tracking-[0.33px]">
            <span>{t("why_4_title")}</span>
            <span className="text-[#000] text-lg sm:text-[22.5px] font-normal not-italic sm:leading-[38px] sm:tracking-[0.33px]">
              {t("why_4_desc")}
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}

export default WhyLearn;
