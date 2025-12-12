'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import GridImages from '@/components/GridImages';
import { UseTask } from '../HomeLayout';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';
import Images from '../Configs/GalleryImages';

export default function page() {
  const language = UseTask().language;

  return (
    <div className="pt-[154px] sm1:pt-[128px] lg:pt-[72px]">
      {/* Background and container */}
      <div className="bg-grid lg:pt-12 md:pt-6">
        <div className="bg-white lg:mx-20 sm:mx-12">
          <div className="md:px-24 lg:px-44 sm:px-12 px-4 py-10 text-[15px] text-bg-blue">
            {/* Page Title */}
            <h2 className="text-bg-blue text-center text-[35px] lg:pb-12 pb-6 font-bold bottom-to-top px-4">
              {language === 'tamil' ? Tamil.galry_heading_txt : English.galry_heading_txt}
            </h2>
            <GridImages photos={Images} />
          </div>
        </div>
      </div>
    </div>
  );
}
