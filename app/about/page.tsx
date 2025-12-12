"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import Link from 'next/link';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';
import { UseTask } from '../HomeLayout';
import Members from '@/components/Members';


export default function Page() {
  const language = UseTask().language;

  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px]'>
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className='md:px-20 lg:px-32 xl:px-44 sm:px-12 px-4 py-10  text-[15px] text-gray-950'>
            <h2 className='text-bg-blue text-center text-[35px] pb-6 font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? "வாழ்வகமும் அதன் வளம் மிக்க பணிகளும்" : "Vaazhvaham And Its Prosperous Tasks"}
            </h2>

            {language === 'tamil' ? (
              <div className='pb-6 text-justify text-[12px]'>
                <p className='mt-3'>
                {`விழிப்புலவலுவிழந்த பிள்ளைகள் தடையேதுமின்றித் தமது கல்வியை மேற்கொள்ளவும் சாத்தியமான இதர வாய்ப்புக்கள் அனைத்தையும் பெற்றுத் தமது வாழ்வை வளப்படுத்திக்கொள்ளவும் வேண்டிய அனைத்து வசதிகளையும் வாழ்வகம் முற்றிலும் இலவசமாக வழங்கி வருகின்றது. தற்போது வாழ்வகத்தில் ஆண் பெண் இரு பாலாருமாக ஐம்பத்துமூன்று பி ள்ளைகள் உள்ளனர். இவர்கள் யாவரும் எமது நாட்டின் தற்போதய கல்வி செல்நெறிகளுக்கமைவாக ஏனைய சாதாரண பிள்ளைகளோடு இணைந்து தமது கல்வியினை மேற்கொண்டு வருகின்றனர். ஒன்பது மாணவர்கள் யாழ். பல்கலைக்கழகத்தில் தமது பட்டப்படிப்பினை மேற்கொண்டுள்ளனர். மற்றுமொரு மாணவியான செல்வி உஷா கேசவன் பேராதனைப் பல்கலைக்கழகத்தில் தனது பட்டப் படிப்பினை மேற்கொண்டுள்ளார். இவர்களுள் மூவர் இவ்வாண்டு தமது பட்டப் படிப்பினை நிறைவுசெய்ய உள்ளனர்.`}
                </p>

                <div className='flex justify-center items-center pb-6 mt-3'>
                  <img src="/photos/gallery/2.jpg" className="h-96" alt=''/>
                </div>

                <p>
                {`ஏனைய மாணவர்கள் யாவரும் தெல்லிப்பளை யூனியன் கல்லூரியிலும் சுன்னாகம் இராமநாதன் கல்லூரியிலும் யா/தந்தை செல்வா தொடக்க நிலைப் பள்ளியிலும் தமது கல்வியை மேற்கொண்டு வருகின்றனர். இவர்களுக்கு வேண்டிய உணவு, உடை, தங்குமிடம், அன்றாடப் பாவனைப் பொருட்கள், மருத்துவம், போக்குவரத்து வசதிகள், கல்விக்குத் தேவையான விசேட உபகரணங்கள் போன்ற அனைத்து வசதிகளும் முற்றிலும் இலவசமாக வழங்கப்படுகின்றன. பாடசாலை தவிர்ந்த ஏனைய நேரங்களில் பிரத்தியேக வகுப்புக்கள் நடைபெறுகின்றன. தேவை கருதி ஒருசில மாணவர்கள் தனியார் கல்வி நிலையங்களுக்குச் சென்று கற்பதற்கும் வாய்ப்பளிக்கப்படுகின்றது. கணனிக் கல்வி, ஆங்கிலக் கல்வி என்பன பிரத்தியேகமாக அளிக்கப்படுகின்றன. அத்தோடு, சங்கீதம், நடனம் போன்ற கலைகளும் பயிற்றுவிக்கப்படுகின்றன.`}
                <br></br><br></br>
                {`விழிப்புல வலுவிழந்த மாணவர்களுக்கு விசேடமாக இன்றியமையாத சுயமாக நடமாடுதல், பொருட்களைக் கையாளுதல், அன்றாட வேலைகளை மேற்கொள்ளல் போன்ற இயக்கத்திறன் சார் பயிற்சிகளும் அளிக்கப்படுகின்றன. மேலும் பல்கலைக்கழகத்தில் பயிலும் மாணவர்களுக்கான மாதாந்த உதவு தொகைகள் வழங்கப்படுவதோடு, அவர்களின் தேவைகள் யாவுமே வாழ்வகத்தால் பூர்த்திசெய்யப்படுகின்றன. அத்தோடு மாதம் ஒரு தடவை பெற்றோர்களுக்கான போக்குவரத்துக் கொடுப்பனவும் வழங்கப்பட்டு வருகின்றது.`}
                <br></br><br></br>
                {`வாழ்வகத்துக்கு வெளியே உள்ள சாதாரண பாடசாலைகளில் பயிலும் வறிய மாணவர்களுக்கான இலவச மூக்குக் கண்ணாடி வழங்கும் திட்டமொன்றினையும் எமது ஸ்தாபகர் கலாநிதி அன்னலட்சுமி சின்னத்தம்பி அம்மையாரின் ஞாபகார்த்தமாக முன்னெடுத்துவருகின்றோம். மேலும், எமது நிறுவனத்தின் ஸ்தாபகரும் முதலாவது தலைவருமான கலாநிதி அன்னலட்சுமி சின்னத்தம்பி அவர்களின் நினைவாக “கலாநிதி அன்னலட்சுமி சின்னத்தம்பி ஞாபகார்த்த நலன்புரி நிதியம்” என்னும் பெயரில் நிதியம் ஒன்றினையும் ஆரம்பித்துள்ளோம். இதன்மூலம் எமது மாணவர்களின் குடும்பங்கள், பழைய மாணவர்கள், ஊழியர்கள், முன்னைநாள் ஊழியர்கள் போன்றோருக்கான நலத்திட்டங்களை முன்னெடுக்கத் திட்டமிட்டுள்ளோம்.`}
                </p>
              </div>
            ) : (
              <div className=' pb-6 text-justify text-[14px]'>
                <p className='mt-3'>
                {`Vaazhvaham provides all the facilities in a free manner that the visually impaired children need to pursue their education without any hindrance and enrich their lives by getting all possible other opportunities. At present, there are fifty-three children, both male and female, in the vaazhvaham. All of them are pursuing their education along with other normal children as per the current education trend of our country. Nine students are pursuing their degrees at the University of Jaffna. Another student, Ms. Usha Kesavan, is pursuing her degree at Peradanai University. Three of them are going to complete their degree this year (2024).`}
                </p>

                <div className='flex justify-center items-center pb-6 mt-3'>
                  <img src="/photos/gallery/2.jpg" className="h-96" alt=''/>
                </div>

                <p>
                {`All the other students are pursuing their education at J/Union College, J/Ramanathan College, and J/Thanthai Selva Primary School. All the facilities like food, clothing, shelter, daily necessities, medical, transport facilities, and special equipment needed for education are provided completely free of cost. Special classes are held after school hours. A few students are given the opportunity to study in private educational institutes as per their needs. Computer and English education is provided exclusively. Besides, arts like singing and dancing are also taught.`}
                <br></br><br></br>
                {`Mobility training is also provided to visually impaired students, which is especially essential for self-movement, handling of objects, and daily tasks.  And, monthly stipends are given to the students who are studying in the university and all their needs are met by vaazhvaham. Along with this, transportation allowance for parents is also provided once a month.`}
                <br></br><br></br>
                {`In memory of our founder Dr.Annaladsumy Sinnathamby, we are also carrying out a project to provide free spectacles to poor students studying in normal schools outside the vaazhvaham. Furthermore, we have started a fund named "Dr. Annalakshmi Chinnathambi Memorial Welfare Fund" in memory of our founder and first chairman, Dr. Annaladsumy Sinnathamby. Through this, we plan to carry out welfare programs for the families of our students, alumni, employees, future employees, etc.`}
                </p>
              </div>
            )}

            <div className='pb-8'>
              <Members />
            </div>

            <div className='flex justify-center items-center  '>
              <Link href='/history'>
                <button className='bg-bg-blue px-6 py-2 text-[14px] rounded-3xl text-white  hover:opacity-50' type='button'>
                  {language === 'tamil' ? Tamil.hst_heading_txt : English.hst_heading_txt}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}