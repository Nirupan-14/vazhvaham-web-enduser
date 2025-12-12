"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';
import { UseTask } from '../HomeLayout';


export default function page() {
  const language = UseTask().language;

  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px]'>
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className='md:px-32 lg:px-44  sm:px-12 px-4 py-10  text-[15px] text-bg-blue'>
            <h2 className='text-bg-blue text-center text-[35px] pb-12 font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? Tamil.publ_heading_txt : English.publ_heading_txt}
            </h2>

            <div className="flex justify-around">
              <div className="w-72 grid justify-items-center text-center">
                <img src="/photos/publication/1.jpg" className="h-72 pb-6" alt=''/>
                {language === 'tamil' ? (
                  <a href="/files/publications/YearReport2023.pdf" target='_blank' className='hover:underline'>
                  அமரர் கலாநிதி அன்னலட்சுமி சின்னத்தம்பி உதயநாளும் பரிசுத்தினமும் - 2024,
                  ஆண்டறிக்கை - 2023
                  </a>
                ) : (
                  <a href="/files/publications/YearReport2023.pdf" target='_blank' className='hover:underline'>
                  Late Dr.Annaluxmi Sinnathambi Birth Anniversary and Prize giving day - 2024,
                  <br></br>Year Report - 2023
                  </a>
                )}
              </div>

              <div className="w-72 grid justify-items-center text-center">
                <img src="/photos/publication/2.jpeg" className="h-72 pb-6" alt=''/>
                {language === 'tamil' ? (
                  <a href="/files/publications/YearReport2023.pdf" target='_blank' className='hover:underline'>
                  அமரர் கலாநிதி அன்னலட்சுமி சின்னத்தம்பி நினைவு நாளும் நினைவுப்பேருரையும் - 2024
                  </a>
                ) : (
                  <a href="/files/publications/YearReport2023.pdf" target='_blank' className='hover:underline'>
                  Late Dr.Annaluxmi Sinnathambi Memorial Day and Speech - 2024
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}