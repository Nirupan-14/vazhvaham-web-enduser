"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import English from '@/app/Configs/Language/English';
import Tamil from '@/app/Configs/Language/Tamil';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Banner(props: any) {
  const language = props.language;
  const [maskPosition, setMaskPosition] = useState("center bottom");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollY / scrollableHeight;

      // Calculate position from bottom (100%) to top (0%)
      setMaskPosition(`center calc(100% - ${scrollProgress * 100}%)`);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <>
      {props.full ? (
        <div className="w-full h-full flex justify-center items-center bg-white">
          <div className="relative w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('/photos/vallvaham.jpeg')",
              backgroundSize: "cover",
              backgroundPosition: maskPosition,
              // Prevent background image repetition
            }}
          >
            {/* Overlay Text Mask */}
            <div className="flex h-full ">
              <div className="w-full bg-blue-900 bg-opacity-50 flex items-center justify-center">
                <div className="grid gap-4">
                  <div className="uppercase text-[26px] text-center font-bold text-white transition">
                    {language === 'tamil' ? Tamil.banner_text : English.banner_text}
                  </div>
                  <div className='flex justify-center items-center text-center pt-6 lg:pt-0 '>
                    <Link href="/support">
                    <button className="uppercase py-2 text-[16px] px-6 rounded-3xl bg-white text-red1 hover:text-bg-blue transition">
                      {language === 'tamil' ? Tamil.bannet_btn_txt : English.bannet_btn_txt}
                    </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full lg:h-[400px] h-40 flex justify-center items-center bg-white">
          <div className="relative w-full lg:h-[250px] h-40 bg-cover bg-center lg:mx-20"
            style={{
              backgroundImage: "url('/photos/vallvaham.jpeg')",
              backgroundSize: "cover",
              backgroundPosition: maskPosition,
              // Prevent background image repetition
            }}
          >
            {/* Overlay Text Mask */}
            <div className="flex h-full ">
              <div className="w-full lg:h-[250px] h-60 bg-blue-900 bg-opacity-50 flex items-center justify-center">
                <div className=" lg:flex lg:justify-center lg:items-center  gap-4">
                  <div className="uppercase text-[26px] text-center font-bold text-white transition">
                    {language === 'tamil' ? Tamil.banner_text : English.banner_text}
                  </div>
                  <div className='flex justify-center items-center text-center pt-6 lg:pt-0 '>
                    <Link href="/support">
                    <button className="uppercase py-2 text-[16px] px-6 rounded-3xl bg-white text-red1 hover:text-bg-blue transition">
                      {language === 'tamil' ? Tamil.bannet_btn_txt : English.bannet_btn_txt}
                    </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
