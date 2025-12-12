"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import Link from 'next/link';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';
import { UseTask } from '../HomeLayout';

export default function page() {
  const language = UseTask().language;
  const news = [
    {
      id: 1,
      title: {
        ta:"உலக பிரெய்லி நாள்",
        en:"International Brile Day celebration - 4th January 2025"
      },
      description:{
        ta: "உலக பிரெய்லி நாள் ஒவ்வோர் ஆண்டும் ஜனவரி மாதம் 4 ஆம் தேதியன்று சர்வதேச அளவில் அனுசரிக்கப்படுகிறது. பார்வையற்றோர் மற்றும் பார்வை குறைபாடு உடையோர் ஆகியவர்கள் மனித உரிமைகளை முழுமையாக உணர்ந்து கொள்ள உதவும் தகவல் தொடர்பு சாதனமான பிரெய்லியின் முக்கியத்துவத்தைப் பற்றிய விழிப்புணர்வை இந்நாள் கொண்டாடுகிறது. <br></br><b>அன்றைய தினம் பிறேயில் எழுத்து மற்றும் வாசிப்பு தொடர்பான போட்டி ஒன்றினை நடத்த திட்டமிட்டுள்ளோம்.</b>",
        en: "World Braille Day is observed internationally on 4 January every year. The day celebrates the importance of Braille, a communication tool that helps blind and visually impaired people fully realize their human rights. <br></br><b>We are planning to conduct Brile reading and writing competition on that day.</b>"
      },
      image: "/photos/news/1/img.jpeg",
      expiredAt: "2025-01-04",
      createdAt: "2025-01-02T16:26:41.180+00:00"
    },
    {
      id: 2,
      title: {
        ta:"நிறுவுனர் தினமும் பரிசுத்தினமும் - 2025",
        en:"Founder’s Day and Prize Giving Day celebration - 11th January 2025"
      },
      description:{
        ta: "கலாநிதி  அன்னலட்சுமி சின்னத்தம்பி உதயநாளும் பரிசுத்தினமும் நிகழ்வு எதிர்வரும் 11.01.2025 அன்று நடைபெறவுள்ளது என்பதை பெருமிதத்தோடு அறியத்தருகின்றோம். <br></br><b>கொளரவ பாராளுமன்ற உறுப்பினர் சுகத் வசந்த டி சில்வா</b> அவர்கள் பிரதம அதிதியாக கலந்துகொள்ள உள்ளார்.",
        en: "We are proudly announced that the birth anniversary of Dr Annaladsumy Sinnathambi and prize giving day will be held on 11th January 2025. <br></br><b>Hon. Sugath Wasantha De Silva</b> member of parliament will participate as chief guest."
      },
      image: "/photos/news/2/img.jpeg",
      expiredAt: "2025-01-12",
      createdAt: "2025-01-06T16:26:41.180+00:00"
    }
  ];

  const isNew = (news: any) => {
    const today = new Date();
    const month = today.getMonth() + 1;
    const date = today.getDate();
    const nwsDate = new Date(news.expiredAt);
    const nwsMonth = nwsDate.getMonth() + 1;
    const nwsdate = nwsDate.getDate();

    if ((nwsDate.getFullYear() - today.getFullYear()) === 0) {
      if ((nwsMonth - month) === 0) {
        return ((nwsdate - date) >= 0)
      }
      return ((nwsMonth - month) > 0);
    }
    return (nwsDate.getFullYear() - today.getFullYear() > 0);
  }

  return (
    <div className="pt-[154px] sm1:pt-[128px] lg:pt-[72px]">
      {/* Background and container */}
      <div className="bg-grid lg:pt-12 md:pt-6">
        <div className="bg-white lg:mx-20 sm:mx-12">
          <div className="md:px-24 lg:px-20 sm:px-12 px-4 py-10 text-[15px] text-gray-950">
            {/* Page Title */}
            <h2 className="text-bg-blue text-center text-[35px] lg:pb-12 pb-6 font-bold bottom-to-top px-4">
              {language === 'tamil' ? Tamil.news_heading_txt : English.news_heading_txt}
            </h2>

            <div className='grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-6 lg:px-4'>
            {news.reverse().map((nws: any, index: any) => {
              return (
                <div key={index} className={`border-[1px] px-6 py-3 md:px-4 md:py-2 lg:px-6 lg:py-3 text-justify min-h-64 ${isNew(nws) ? 'shadow-lg shadow-bg-blue hover:shadow-xl hover:shadow-bg-blue' : 'hover:shadow-lg'}`}>

                  <Link href={{pathname: `/news/view`, query: {data: JSON.stringify(nws), position: index}}}>
                    <div className={`py-2 font-bold ${language === 'tamil' ? 'text-[15px]' : 'text-[16px]'}`}>
                      {language === 'tamil' ? nws.title.ta : nws.title.en}
                      {isNew(nws) && (<span className="bg-red-900 p-2 ml-2 rounded-3xl text-white text-[11px]">NEW</span>)}
                    </div>

                    <hr className="" />

                    <div className={`pt-4 h-28 overflow-hidden ${language === 'tamil' ? 'text-[14px]' : 'text-[15px]'}`} dangerouslySetInnerHTML={{ __html: language === 'tamil' ? nws.description.ta : nws.description.en }}></div>

                    <div className="text-red-950 text-[12px] cursor-pointer flex justify-end items-end">
                      {language === 'tamil' ? Tamil.read_more_lbl : English.read_more_lbl}
                      <span className='text-bold pl-1 text-[14px]'>...</span>
                    </div>
                  </Link>
                </div>
              )
            })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}