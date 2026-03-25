import React from "react";
import { useTranslation } from "react-i18next";
import { BehanceSVG, FacebookSVG, InstagramSVG, LinkedInSVG, SocialMediaSVG, TwitterSVG, VimeoSVG, YoutubeSVG } from "./svg";

function Footer() {
  const { t } = useTranslation();

  const socialMediaIcons = [
    {
      icon: SocialMediaSVG,
      link: "",
    },
    {
      icon: InstagramSVG,
      link: ""
    },
    {
      icon: LinkedInSVG,
      link: "",
    },
    {
      icon: YoutubeSVG,
      link: ""
    },
    {
      icon: BehanceSVG,
      link: "",
    },
    {
      icon: TwitterSVG,
      link: ""
    },
    {
      icon: VimeoSVG,
      link: "",
    },
    {
      icon: FacebookSVG,
      link: ""
    },
  ];

  return (
    <footer className="bg-[#111] text-white px-8 py-4">
      <div className="max-w-[1680px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left - Copyright */}
        <div className="text-[#FFF] text-[10.4px] font-bold not-italic leading-[13px] tracking-[0.325px]">
          <p>2024 Carlos Toledano. Todos los derechos reservados.</p>
          <p>Aviso Legal Política de privacidad</p>
        </div>

        {/* Center - Contact */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M22 4.5H9C7.9 4.5 7 5.4 7 6.5V15.5C7 16.0304 7.21071 16.5391 7.58579 16.9142C7.96086 17.2893 8.46957 17.5 9 17.5H22C23.11 17.5 24 16.61 24 15.5V6.5C24 5.96957 23.7893 5.46086 23.4142 5.08579C23.0391 4.71071 22.5304 4.5 22 4.5ZM22 15.5H9V8.17L15.5 11.5L22 8.17V15.5ZM15.5 9.81L9 6.5H22L15.5 9.81ZM5 15.5C5 15.67 5.03 15.83 5.05 16H1C0.448 16 0 15.55 0 15C0 14.45 0.448 14 1 14H5V15.5ZM3 6H5.05C5.03 6.17 5 6.33 5 6.5V8H3C2.45 8 2 7.55 2 7C2 6.45 2.45 6 3 6ZM1 11C1 10.45 1.45 10 2 10H5V12H2C1.45 12 1 11.55 1 11Z"
              fill="white"
            />
          </svg>
          <p className="text-[#FFF] text-[10.4px] font-bold not-italic leading-[13px] tracking-[0.325px]">
            {t("contact")}
          </p>
        </div>

        {/* Right - Social Icons */}
        <div className="flex items-center gap-2 xl:gap-5 justify-center">
          {socialMediaIcons?.map((item, index)=> (

          <div key={index} className="flex w-[24px] h-[24px] justify-center items-center rounded-full bg-[#24AEFC] shrink-0 cursor-pointer hover:bg-white transition-all duration-300">
           <item.icon />
          </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
