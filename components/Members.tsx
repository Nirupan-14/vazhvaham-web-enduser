"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { UseTask } from '@/app/HomeLayout';


export default function Members(props: any) {
  console.log('Members', props);
  const language = UseTask().language;
  const members = [
    {
      id: 1,
      title: {
        ta: "தலைவர்",
        en: "President",
      },
      name: {
        ta: "திரு. ஆ. ரவீந்திரன் J.P(WI)",
        en: "Mr. A. Raveendran J.P(WI)",
      },
      qualifications: "B.A, PGDE (Hons), M.Ed, SLTES – 3.",
      image: "/photos/members/President.jpg",
    },
    {
      id: 2,
      title: {
        ta: "செயலாளர்",
        en: "Secretary",
      },
      name: {
        ta: "திரு. வி.க. ரவீகரன் J.P(WI)",
        en: "Mr. V.K. Raveeharan J.P(WI)",
      },
      qualifications: "B.Com, PGDE, M.Ed (Hons), M.Com (Hons), SLTS.",
      image: "/photos/members/Secretary.jpg",
    },
    {
      id: 3,
      title: {
        ta: "பொருளாளர்",
        en: "Treasurer",
      },
      name: {
        ta: "திரு. த. வாமதேவன் J.P(WI)",
        en: "Mr. T. Vamadevan J.P(WI)",
      },
      qualifications: "Spe. Trd (Primary), B.Ed, Dip.in.School Mgt, M.Ed (Hons),SLPS",
      image: "/photos/members/Treasurer.jpg",
    },
    {
      id: 4,
      title: {
        ta: "உபதலைவர்",
        en: "Vice President",
      },
      name: {
        ta: "திருமதி. மோ.வ. ரவீந்திரன்",
        en: "Mrs. M.V. Raveendran",
      },
      qualifications: "B.A(Hons), PGDE, PGDSE, SLTS – 1.",
      image: "/photos/members/VicePres.jpg",
    },
    {
      id: 5,
      title: {
        ta: "உபசெயலாளர்",
        en: "Asst.Secretary",
      },
      name: {
        ta: "திரு. த. அகிலன்",
        en: "Mr. T. Akilan",
      },
      qualifications: "B.Sc(Computer Science, UK).",
      image: "/photos/members/AssSecr.jpg",
    },
    {
      id: 6,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "திரு. சொ. தருமதன்",
        en: "Mr. S. Tharumathan",
      },
      qualifications: "LL.B, Attorney - at - law",
      image: "/photos/members/Committee1.jpg",
    },
    {
      id: 7,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "திரு. இ. சுத்தானந்தன்",
        en: "Mr. R. Suththananthan",
      },
      qualifications: null,
      image: "/photos/members/Committee2.jpg",
    },
    {
      id: 8,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "திரு. த. சண்முகநாதன்",
        en: "Mr. T. Shanmuganathan",
      },
      qualifications: null,
      image: "/photos/members/Committee3.jpg",
    },
    {
      id: 9,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "திரு. ப. திருக்குமரன்",
        en: "Mr. P. Thirukumaran",
      },
      qualifications: null,
      image: "/photos/members/Committee4.jpg",
    },
    {
      id: 10,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "செல்வி. டி. ஞானசீலன்",
        en: "Miss. D. Gnanaseelan",
      },
      qualifications: "B.A(Hons), Dip. in Counselling",
      image: "/photos/members/Committee5.jpg",
    },
    {
      id: 11,
      title: {
        ta: "குழு உறுப்பினர்",
        en: "Committee Member",
      },
      name: {
        ta: "திருமதி. பி. நேமிநாதன்",
        en: "Mrs. P. Neminathan",
      },
      qualifications: null,
      image: "/photos/members/Committee6.jpg",
    },
  ]

  return (
    <div className='bg-white'>
      <div className='text-[15px] text-gray-950'>
        <h2 className='text-bg-blue text-center text-[35px] pb-6 font-bold bottom-to-top capitalize'>
          {language === 'tamil' ? "நிர்வாக உறுப்பினர்கள்" : "Executive members"}
        </h2>

        <div className='grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-6 lg:px-4'>
          {members.map((member, index) => {
            return (
              <div key={index} className="border-[1px] hover:shadow-lg">
                <div className='flex justify-center items-baseline md:h-36 xl:h-60 lg:h-48 overflow-hidden'>
                  <img src={member.image} className="w-full" alt={member.title.en} />
                </div>

                <div className='px-3'>
                  <div className="py-2 font-bold text-[13px] md:text-[12px]">
                    {language === 'tamil' ? member.title.ta : member.title.en}
                  </div>

                  <p className="py-1 font-bold text-start md:text-[13px] xl:text-[16px] text-[14px] text-bg-blue">
                    {language === 'tamil' ? member.name.ta : member.name.en}
                  </p>

                  <div className="text-[13px] md:text-[12px] pb-4 justify-center text-[#636362]">
                    <p>{member.qualifications}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}