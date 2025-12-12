"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Banner from '../components/Banner';
import Events from '../components/Events';
import News from '../components/News';
import English from '../app/Configs/Language/English';
import Tamil from '../app/Configs/Language/Tamil';
import { useEffect, useRef } from 'react';
import { UseTask } from "./HomeLayout";

export default function Home(props: any) {
  console.log('Home', props);
  const language = UseTask().language;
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
    <div className='bg-white'>
      {/* Video Background Section */}
      <div className="relative w-auto h-auto overflow-hidden pt-[154px] sm1:pt-[128px] lg:pt-[72px]">
        {/* Fullscreen Background Video */}
        <video
          src="/Videos/HomeVideo.mp4"
          className="w-auto h-auto object-cover  "
          controls={false}
          autoPlay
          loop
          muted
        ></video>

        {/* Overlay Content on Top of Video */}
        <div className=" absolute top-0 w-full h-full flex flex-col justify-between bg-[#6363628F] bg-opacity-30">

          {/* Heading Text */}
          <div className="text-center lg:pt-52 pt-44   ">
            <p className="text-white lg:text-[79px] text-[32px] sm:text-[44px] font-bold">
              {language === 'tamil' ? Tamil.home_hero_title : English.home_hero_title}</p>
            <p className="md:text-[25px] text-[14px] text-blue-900  px-2 xl:px-4 ">
              {language === 'tamil' ? Tamil.home_hero_sub_txt : English.home_hero_sub_txt}</p>
          </div>

          {/* Bottom Grid Section (Visible on Desktop Only) */}
          <div className="hidden lg:flex   ">
            <div className="lg:px-20 xl:px-32">
              <div className="w-full lg:grid lg:grid-cols-3">

                {/* Mission Statement */}
                <div className="lg:col-span-2 bg-grid text-[15px] flex-col justify-center items-center text-center py-12 px-6 lg:px-12 text-bg-blue ">
                  <p className="text-[32px] font-bold pb-6">
                    {language === 'tamil' ? 'பணிக்கூற்று' : 'OUR MISSION'}
                  </p>
                  <p className='text-justify'>
                    {language === 'tamil' ?
                    'விழிப்புலவலுவிழந்தவர்கள், கல்வியின் ஊடாக உள்ளத் தெளிவு பெற்று முழுமையாகத் தம்மை அறிவதன் மூலமாக கிடைக்கக்கூடிய வளங்களைக் கொண்டு ஏனையவர்கள் யாவருக்கும் கிடைக்கும் அதே உரிமைகளையும் வாய்ப்புக்களையும் சமமாகப் பெற்று சிறந்த பண்புத்தரத்துடன் வாழ வழிசெய்தல்.'
                    :
                    'To prepare the visually handicapped to pave the way for living with good qualities using available resources to have equal opportunities and rights like others have by getting purity of mind and realizing themselves completely through education.'
                    }
                  </p>
                </div>

                {/* Motto Section */}
                <div className="bg-[url('/photos/vallvaham.jpeg')] bg-cover bg-bottom bg-no-repeat lg:col-span-1 relative ">
                  <div className="bg-bg-blue bg-opacity-50 inset-0 absolute flex flex-col justify-center items-center text-center px-6 text-white h-auto">
                    <p className="pb-2 text-[32px] font-bold">{language === 'tamil' ? 'மகுட வாசகம்' : 'Motto'}</p>
                    <p>
                      {language === 'tamil' ? 'கல்வியே ஒளி கல்வியே வழி' : 'Education is light Education is path.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>


      {/* Mission Section for Mobile */}
      <div className="lg:hidden">
        <div className="lg:px-20 xl:px-32">
          <div className="w-full lg:grid lg:grid-cols-3">
            {/* Mission Statement */}
            <div className="lg:col-span-2 bg-grid text-[15px] flex-col justify-center items-center text-center py-12 px-6 lg:px-12 text-bg-blue">
              <p className="text-[32px] font-bold pb-6">
                {language === 'tamil' ? 'பணிக்கூற்று' : 'OUR MISSION'}
              </p>
              <p>
                {language === 'tamil' ?
                'விழிப்புலவலுவிழந்தவர்கள், கல்வியின் ஊடாக உள்ளத் தெளிவு பெற்று முழுமையாகத் தம்மை அறிவதன் மூலமாக கிடைக்கக்கூடிய வளங்களைக் கொண்டு ஏனையவர்கள் யாவருக்கும் கிடைக்கும் அதே உரிமைகளையும் வாய்ப்புக்களையும் சமமாகப் பெற்று சிறந்த பண்புத்தரத்துடன் வாழ வழிசெய்தல்.'
                :
                'To prepare the visually handicapped to pave the way for living with good qualities using available resources to have equal opportunities and rights like others have by getting purity of mind and realizing themselves completely through education.'
                }
              </p>
            </div>

            {/* Motto Section */}
            <div className="lg:col-span-1 text-white bg-[url('/photos/img1.jpg')] bg-cover bg-bottom bg-no-repeat">
            <div className='bg-bg-blue bg-opacity-50 flex-col justify-center items-center text-center py-12 px-6'>
              <p className="pb-4 text-[32px] font-bold">
                {language === 'tamil' ? 'மகுட வாசகம்' : 'Motto'}
              </p>
              <p>
                {language === 'tamil' ? 'கல்வியே ஒளி கல்வியே வழி' : 'Education is light Education is path.'}
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div>
        <div className="lg:px-20 xl:px-32">
          <div className="w-full lg:grid lg:grid-cols-3">

            {/* Vision */}
            <div className="lg:col-span-2 bg-bg-blue text-[15px] flex-col justify-center items-center text-center py-12 px-6 lg:px-12 text-white">
              <p className="text-[32px] font-bold pb-6">
                {language === 'tamil' ? 'தூரநோக்கு' : 'OUR VISION'}
              </p>
              <p className='text-justify'>
                {language === 'tamil' ?
                'விழிப்புல வலுவிழந்தவர்களை கல்வியின் ஊடாக அறிவாற்றலும் செயற்றிறனும் வாழ்வின் சவால்கள் அனைத்தையும் எதிர்கொள்ளக் கூடிய சமநிலை ஆளுமையும் மிக்கவர்களாக்குதல்.'
                :
                'To empower the visually handicapped to develop the potential balanced personality with knowledge and efficiency for facing the challenging life through Education.'
                }
              </p>
            </div>

            {/* Contact Section */}
            <div className="lg:col-span-1 bg-grid text-[15px] flex-col justify-center items-center text-center py-14 px-4 text-bg-blue">
              <p className='text-[32px] font-bold pb-6'>{language === 'tamil' ? 'தொடர்பு கொள்ள' : 'Contacts'}</p>
              <p>
                {language === 'tamil' ? 'மின்னஞ்சல் : ' : 'E-mail : '} <span>vaazhvaham1988@gmail.com</span>
              </p>
              <p>
                {language === 'tamil' ? 'தொலைபேசி எண் : ' : 'Call To : '} <span>021-224-0146</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      <Events language={language} />
      <Banner language={language} />
      <div className='lg:pt-14 lg:pb-28 py-28 sm:px-14 lg:px-24  xl:px-[180px]'>
        <h3 ref={headingRef} className= 'font-bold text-center text-[36px] text-bg-blue pb-20 heading-animation heading-clamp' >
          {language === 'tamil' ? Tamil.home_news_sec_title : English.home_news_sec_title}
        </h3>

        <News language={language} rmNws={null} />
      </div>

    </div>
  );
}
