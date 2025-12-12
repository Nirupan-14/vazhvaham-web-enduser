"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef } from 'react';
import Link from "next/link";
import Tamil from '@/app/Configs/Language/Tamil';
import English from '@/app/Configs/Language/English';

export default function Events(props: any) {
  const language = props.language;
  const headingRef = useRef(null);

  const events = [
    {
      id: 1,
      title: {
        ta:"பிரெய்லி தினம்",
        en:"Braille Day"
      },
      description:{
        ta: "உலக பிரெய்லி நாள் ஒவ்வோர் ஆண்டும் ஜனவரி மாதம் 4 ஆம் தேதியன்று சர்வதேச அளவில் அனுசரிக்கப்படுகிறது. பார்வையற்றோர் மற்றும் பார்வை குறைபாடு உடையோர் ஆகியவர்கள் மனித உரிமைகளை முழுமையாக உணர்ந்து கொள்ள உதவும் தகவல் தொடர்பு சாதனமான பிரெய்லியின் முக்கியத்துவத்தைப் பற்றிய விழிப்புணர்வை இந்நாள் கொண்டாடுகிறது. <br></br><b>அன்றைய தினம் பிறேயில் எழுத்து மற்றும் வாசிப்பு தொடர்பான போட்டி ஒன்றினை நடத்த திட்டமிட்டுள்ளோம்.</b>",
        en: "World Braille Day is observed internationally on 4 January every year. The day celebrates the importance of Braille, a communication tool that helps blind and visually impaired people fully realize their human rights. <br></br><b>We are planning to conduct Brile reading and writing competition on that day.</b>"
      },
      image: "/photos/news/1/img.jpeg",
      date: "2025-01-04",
      place: null,
      videoLink: null,
      images: null,
      createdAt: "2025-01-02T16:26:41.180+00:00"
    },
    {
      id: 2,
      title: {
        ta:"பரிசு தினம்",
        en:"Prize Day"
      },
      description: null,
      image: "/photos/news/2/img.jpeg",
      date: "2025-01-11",
      place: null,
      videoLink: null,
      images: null
    },
    {
      id: 3,
      title: {
        ta:"தைப்பொங்கல்",
        en:"Thai Pongal"
      },
      description: null,
      image: "/photos/news/1/img.jpeg",
      date: "2025-01-14",
      place: null,
      videoLink: null,
      images: null,
      createdAt: "2025-01-02T16:26:41.180+00:00"
    },
  ];

  const isNew = (event: any) => {
    const today = new Date();
    const month = today.getMonth() + 1;
    const date = today.getDate();
    const evntDate = new Date(event.date);
    const evntMonth = evntDate.getMonth() + 1;
    const evntdate = evntDate.getDate();

    if ((today.getFullYear() - evntDate.getFullYear()) === 0) {
      if ((month - evntMonth) === 0) {
        return ((date - evntdate) <= 2)
      }
      return ((evntMonth - month) < 7);
    }
    return (today.getFullYear() - evntDate.getFullYear() < 7);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("top-to-bottom");
            observer.unobserve(entry.target); // Optional: stop observing after animation
          }
        });
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    return () => {
      if (headingRef.current) observer.unobserve(headingRef.current);
    };
  }, []);

  return (
    <div className='bg-white py-28'>
      {/* Heading with Animation */}
      <div className=''>
        <h3 ref={headingRef} className="font-bold text-center text-[36px] text-bg-blue pb-20 heading-animation heading-clamp">
          {language === 'tamil' ? Tamil.home_evnt_sec_title : English.home_evnt_sec_title}
        </h3>
      </div>

      <div className='flex justify-center items-center'>
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 px-4 sm:px-10 md:px-12 lg:px-20 xl:px-44'>

          {events.reverse().map((event: any, index: any) => {
            return (
              <div key={index} className={`text-justify min-h-64 shadow-xl ${isNew(event) && 'hover:shadow-lg hover:shadow-bg-blue'}`}>

                <Link href={event.description ? ({pathname: `/event/view`, query: {data: JSON.stringify(event), position: index}}) : '/event'} >
                  <div className="hover:shadow-lg p-4 sm:p-5 lg:p-0">
                    <div className='flex justify-center items-center h-52'>
                      <img src={event.image} className="h-52 w-full" alt={event.title.en} />
                    </div>

                    <div className="text-center text-[#636362]">
                      <div className="gap-2 text-[15px] pt-2 pb-2 justify-start items-start lg:hidden flex">
                        <p suppressHydrationWarning={true}>{new Date(event.date).toDateString()}</p>
                        {event.place && (
                          <>
                            <p>|</p>
                            <p>{event.place}</p>
                          </>
                        )}
                      </div>

                      <p className={`py-4 font-bold text-start lg:text-center ${language === 'tamil' ? 'text-[16px]' : 'text-[18px] lg:text-[20px]'}`}>
                        {language === 'tamil' ? event.title.ta : event.title.en}
                        <span className='lg:hidden ml-4'>
                          {isNew(event) ? (
                            <span className="bg-red-900 p-2 rounded-3xl text-white text-[11px]">NEW</span>) : (
                            <span className="bg-white p-2 rounded-3xl text-white text-[11px]"></span>
                          )}
                        </span>
                      </p>

                      <div className="gap-2 text-[15px] pb-4 justify-center items-center hidden lg:flex">
                        <p suppressHydrationWarning={true}>{new Date(event.date).toDateString()}</p>
                        {event.place && (
                          <>
                            <p>|</p>
                            <p>{event.place}</p>
                          </>
                        )}
                      </div>

                      <div className='pb-2 hidden lg:block'>
                        {isNew(event) ? (
                          <span className="bg-red-900 p-2 rounded-3xl text-white text-[11px]">NEW</span>) : (
                            <span className="bg-white p-2 rounded-3xl text-white text-[11px]"></span>
                          )}
                      </div>

                      <div className="lg:pb-4 lg:pt-4 pt-8 pb-4">
                        {event.description ? (
                          <button className="text-[14px] bg-bg-blue py-2 lg:px-6 w-full lg:w-auto rounded-3xl text-white hover:opacity-50 max-h-9">
                            {language === 'tamil' ? Tamil.view_more_lbl : English.view_more_lbl}
                          </button>
                        ) : (
                          <button className="text-[14px] py-2 lg:px-6 w-full lg:w-auto rounded-3xl text-bg-blue border border-bg-blue max-h-9">
                            {language === 'tamil' ? Tamil.coming_soon_txt : English.coming_soon_txt}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )
          })}

        </div>
      </div>
    </div>
  );
}
