"use client"; // Mark this file as a Client Component
/* eslint-disable @typescript-eslint/no-explicit-any */
import { IoIosArrowDropleft,IoIosArrowDropright } from 'react-icons/io'; // Add back and forward icons
import { useState, useEffect ,useRef } from "react";
import Link from "next/link";
import Tamil from "@/app/Configs/Language/Tamil";
import English from "@/app/Configs/Language/English";

export default function News(props: any) {
  const [currentIndex, setCurrentIndex] = useState(0); // Manage current index of news items
  const [newsPerPage, setNewsPerPage] = useState(1); // Manage number of news items per page
  //const [showAnimation, setShowAnimation] = useState(false);
  const language = props.language;

  console.log('News props', props, props.rmNws);

  /* useEffect(() => {
    // Trigger the animation on mount
    setShowAnimation(true);
  }, []); */

  const newsItems = [
    {
      id: 'showLastItem',
      title: {
        ta:"",
        en:""
      },
      description:{
        ta: "",
        en: ""
      },
      image: "",
      expiredAt: "",
    },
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
    },
    {
      id: 3,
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
      id: 4,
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
    },
    {
      id: 5,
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
      id: 6,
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

  useEffect(() => {
    const updateNewsPerPage = () => {
        setNewsPerPage(window.innerWidth >= 768 ? 3 : 1);
    };

    updateNewsPerPage(); // Initial check on component mount
    window.addEventListener("resize", updateNewsPerPage); // Update on resize

    return () => {
        window.removeEventListener("resize", updateNewsPerPage); // Cleanup listener on unmount
    };
  }, []);

  const totalPages = Math.ceil(newsItems.length / newsPerPage); // Calculate total pages

  // Handle previous and next button clicks
  const prevNews = () => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? newsItems.length - 1  : prevIndex - 1
        //prevIndex === 0 ? newsItems.length - newsPerPage : prevIndex - newsPerPage
      );
  };

  const nextNews = () => {
      setCurrentIndex((prevIndex) =>
        prevIndex === newsItems.length - 1 ? 0 : prevIndex + 1
        //prevIndex === newsItems.length - newsPerPage ? 0 : prevIndex + newsPerPage
      );
  };

  const headingRef = useRef(null);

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
    <div className='bg-white '>
      <div className='flex justify-center items-center '>
        {/* Left Arrow or Placeholder */}
        <div className='w-12'>
          {currentIndex > 0 ? (
            <div className='cursor-pointer' onClick={prevNews}>
                <IoIosArrowDropleft  size={40} className='text-[#254551] hover:text-red1 px-2' />
            </div>
          ) : (
            <div className='w-12' /> // Placeholder to keep space
          )}
        </div>

        <div className='grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-6 lg:px-4'>
          {/* Show multiple news items based on screen size */}
          {newsItems.reverse().slice(currentIndex, currentIndex + newsPerPage)
            .map((news, index) => (
              <div key={index}>
              {(news.id === 'showLastItem') ? (
                <Link href="/news" key="all" className="min-h-64 min-w-[250px]">
                  <div className='border-[1px] hover:shadow-lg px-6 py-3 md:px-4 md:py-2 lg:px-6 lg:py-3 text-bg-blue min-h-64 flex justify-center items-center'>
                    <div className="text-red-950 text-[16px] cursor-pointer flex justify-center items-center">
                      {language === 'tamil' ? Tamil.view_all_lbl : English.view_all_lbl}
                    </div>
                  </div>
                </Link>
              ) : (
                <>
                  {(props.rmNws !== index.toString()) && (
                    <Link key={index} href={{pathname: `/news/view`, query: {data: JSON.stringify(news), position: index}}}>
                      <div className={`border-[1px] hover:shadow-lg px-6 py-3 md:px-4 md:py-2 lg:px-6 lg:py-3 text-bg-blue ${isNew(news) ? 'shadow-lg shadow-bg-blue hover:shadow-xl hover:shadow-bg-blue' : 'hover:shadow-lg'}`}>
                        <div className={`h-[90px] py-2 font-bold ${language === 'tamil' ? 'text-[16px]' : 'text-[18px]'}`}>
                          {language === 'tamil' ? news.title.ta : news.title.en}
                          {isNew(news) && (<span className="bg-red-900 p-2 ml-2 rounded-3xl text-white text-[11px]">NEW</span>)}
                        </div>

                        <hr className="" />

                        <div className={`pt-4 h-28 overflow-hidden ${language === 'tamil' ? 'text-[14px]' : 'text-[15px]'}`} dangerouslySetInnerHTML={{ __html: language === 'tamil' ? news.description.ta : news.description.en }}></div>

                        <div className="text-red-950 text-[12px] cursor-pointer flex justify-end items-end">
                          {language === 'tamil' ? Tamil.read_more_lbl : English.read_more_lbl}
                          <span className='text-bold pl-1 text-[14px]'>...</span>
                        </div>
                      </div>
                    </Link>
                  )}
                </>
              )}
              </div>
            ))
          }
        </div>

        {/* Right Arrow */}
        <div className='w-12'>
          {currentIndex < newsItems.length - newsPerPage && (
            <div className='cursor-pointer' onClick={nextNews}>
              <IoIosArrowDropright size={40} className='text-[#254551] hover:text-red1 px-2' />
            </div>
          )}
        </div>
      </div>

      {/* Show dots navigation based on news count */}
      <div className='flex justify-center mt-6'>
        {[...Array(totalPages)].map((_, pageIndex) => (
          <span key={pageIndex}
            className={`mx-1 text-2xl cursor-pointer ${pageIndex === Math.floor(currentIndex / newsPerPage) ? 'text-red1' : 'text-gray-400'}`}
            onClick={() => setCurrentIndex(pageIndex * newsPerPage)}>
            •
          </span>
        ))}
      </div>
    </div>
  );
}
