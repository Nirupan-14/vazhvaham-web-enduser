"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import News from '@/components/News';
import { UseTask } from '@/app/HomeLayout';
export const dynamic = 'force-dynamic';

let news: any = null ;
let position: any = null ;

export default async function Page(props: any) {
  const language = UseTask().language;

  try {
    const params: any = React.use(props.searchParams);
    news = JSON.parse(params.data);
    position = params.position;
  } catch (error) {
    console.log(error);
  }

  return (
    <div className="pt-[154px] sm1:pt-[128px] lg:pt-[72px] ">
      <div className="bg-white lg:py-12 md:py-6 ">
        <div className=" lg:mx-48 sm:mx-12 ">
          {news && (
            <div className="border md:px-24 lg:px-32 sm:px-12 px-4 py-10 text-[15px] text-gray-950 text-center">
              <h3 className='font-bold text-bg-blue text-[24px]'>
                {language === 'tamil' ? news.title.ta : news.title.en}
              </h3>

              <div className='flex justify-center items-center py-6'>
                <img src={news.image} className='h-80' alt='Braille Day'/>
              </div>

              <div className={`pt-6 text-justify ${language === 'tamil' ? 'text-[14px]' : 'text-[15px]'}`} dangerouslySetInnerHTML={{ __html: language === 'tamil' ? news.description.ta : news.description.en }}></div>

            </div>
          )}

          <div className=" pt-6 lg:pt-12">
            <News rmNws={position} />
          </div>
        </div>
      </div>
    </div>
  );
}