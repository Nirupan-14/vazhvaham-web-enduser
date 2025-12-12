'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import GridImages from '@/components/GridImages';
import { UseTask } from '@/app/HomeLayout';
import Images from '../../Configs/GalleryImages';

let event: any = null ;

export default function Page(props: any) {
  const language = UseTask().language;

  try {
    const params: any = React.use(props.searchParams);
    event = JSON.parse(params.data);
  } catch (error) {
    console.log(error);
  }

  return (
    <div className="pt-[154px] sm1:pt-[128px] lg:pt-[72px]">
      <div className="bg-white lg:pt-12">

        {/* Main Content */}
        <div className="bg-white lg:mx-20">
          <div className="xl:px-24 lg:px-20 md:px-12 lg:py-10 py-6 text-[15px] text-gray-950">
            {event && (
              <div className='shadow-2xl'>
                <div className="text-center text-[#636362] lg:pb-6 px-4 md:px-12">
                  {/* Event Title Section */}
                  <h2 className="text-bg-blue text-center text-[35px] font-bold pb-4">
                    {language === 'tamil' ? event.title.ta : event.title.en}
                  </h2>

                  <div className="flex gap-2 text-[15px] pb-2 justify-center items-center">
                    <p suppressHydrationWarning={true}>{new Date(event.date).toDateString()}</p>
                    {event.place && (
                      <>
                        <p>|</p>
                        <p>{event.place}</p>
                      </>
                    )}
                  </div>

                  {/* <Link href="/event/selectedevent/adddetails">
                    <button className="bg-bg-blue py-3 lg:px-12 w-full lg:w-auto rounded-3xl text-white hover:opacity-50">
                      RSVP
                    </button>
                  </Link> */}
                </div>

                {/* Time & Location Section */}
                <div className={`lg:px-20 lg:pb-12 pb-6 px-4 md:px-12 text-justify ${language === 'tamil' ? 'text-[14px]' : 'text-[15px]'}`} dangerouslySetInnerHTML={{ __html: language === 'tamil' ? event.description.ta : event.description.en }}></div>

                {/* Desktop Image */}
                <div>
                  {event.images ? (
                    <div className="lg:px-8 hidden lg:flex justify-center items-center">
                      <GridImages  photos={event.images}/>
                    </div>
                  ) : (
                    <div className="lg:px-8 hidden lg:flex justify-center items-center">
                      <GridImages photos={Images}/>
                    </div>
                  )}
                </div>

                {/* Mobile Image */}
                {event.images ? (
                  <div className="lg:hidden flex justify-center items-center pb-6">
                    <GridImages photos={event.images}/>
                  </div>
                ) : (
                  <div className="lg:hidden flex justify-center items-center pb-6">
                    <GridImages photos={Images}/>
                  </div>
                )}

                {/* Share Event Section */}
                <div className="lg:px-20 px-4 md:px-12 lg:pt-12 py-6 text-bg-blue">
                  {/* <h4 className="text-[22px] font-bold">Share this event</h4>
                  <div className="text-[22px] pt-4 pb-2 flex gap-6">
                    <RiFacebookFill className="hover:opacity-50" />
                    <FaWhatsapp className="hover:opacity-50" />
                  </div> */}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
