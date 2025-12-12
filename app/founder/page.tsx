"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { UseTask } from '../HomeLayout';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';


export default function page() {
  const language = UseTask().language;

  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px]'  >
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className='md:px-32 lg:px-44  sm:px-12 px-4 py-10  text-[15px] text-gray-950'>
            <h2 className='text-blue-900 text-center text-[35px] pb-12 font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? Tamil.fnd_heading_txt : English.fnd_heading_txt}
            </h2>

            <div className='flex justify-center items-center pb-6'>
              <img src="/photos/founder/fnd.png" className='w-auto lg:h-60 h-52' alt=''/>
            </div>
            <h3 className={`font-bold text-center ${language === 'tamil' ? 'text-[16px]' : 'text-[20px]'}`}>
              {language === 'tamil' ? "கலாநிதி அன்னலட்சுமி சின்னத்தம்பி" : "Dr.Annaluxmi Sinnathambi"}
            </h3>

            {language === 'tamil' ? (
              <div className='pb-6 text-justify text-[13px] mt-3'>
                <label className='text-[16px] font-semibold'>தீபமாய் தெய்வமாய்</label>

                <p className='mt-3'>
                  {`நமது ஈழமணித் திருநாட்டின் விசேட கல்வி வரலாற்றில் செல்வி. அன்னலட்சுமி சின்னத்தம்பி என்ற நாமம் எப்போதும் தனித்துவமாய் மிளிர்ந்து கொண்டிருக்கும்  'எங்கள் கண்களில் ஒளியில்லையே' 'இந்த ஒளியற்ற கண்களால் இந்தப் பரந்த உலகை நாம் எப்படித் தரிசிக்க முடியும்? களிப்புடன் எப்படி வாழ முடியும்?' என்று கலங்கிக் கண்ணீர் வடித்து நின்ற பிள்ளைகளின் கரங்களைக் கருணையோடு பற்றி, கல்வி வெளிச்சத்தின் முன் அழைத்து வந்தவர் இந்த அன்னை மருத்துவ விஞ்ஞானத்தால் உங்கள் கண்களைப் பெற்றுத்தர  முடியாது போகலாம். ஆனால், கல்வி என்னும் ஒப்பிலாக் கண்களை வழங்க என்னால் முடியும். அதன் துணையோடு நீங்களும் இந்தக் காசினியில் களிப்போடு வாழமுடியும் என்று தன்னம்பிக்கையோடு உரைத்தார் இந்தத் தாய். வெறும் வார்த்தையோடு மட்டும் நின்றுவிடாமல், தன் பணிவாழ்வின் மூலம் அதைச் சாதித்தும் காட்டினார்.`}
                </p>

                <div className='flex justify-center items-center pb-6 mt-3'>
                  <img src="/photos/founder/fd658.jpg" className='  md:w-[588px] w-[350px] lg:h-60 h-52' alt=''/>
                </div>

                <p className='mt-3'>
                  {`1972ல் இலங்கை ஒன்றிணைக்கப்பட்ட கல்வித் திட்டத்தின் கீழ் ஒரு விசேட ஆசிரியையாய் இணைந்துகொண்ட இவர் விழிப்புல வலுவிழந்த பல பிள்ளைகளை வெற்றிகரமாய்க் கல்வி நீரோட்டத்தில் இணைய வைத்தார். தன் பணி ஓய்வுக்குப் பின்னரும் தான் வரித்துக்கொண்ட இந்தச் சீரிய பணியை மேலும் வலுவுடன் முன்னெடுக்கவேண்டும் என்னும் நோக்கோடு 29.06.1988 ல் வாழ்வக நிறுவனத்தை உருவாக்கினார்.`}
                  <br></br><br></br>
                  {`தன் இறுதி  மூச்சுள்ளவரை விழிப்புல வலுவிழந்த பிள்ளைகளின் நல்வாழ்வுக்காகப் பலவாறு சிந்தித்து அயராது செயற்பட்ட செல்வி அன்னலட்சுமி சின்னத்தம்பி அம்மையார் 11.09.2006 இறையடி எய்தினார். தான் வாழும் காலத்தில் எந்தவிதப் பெயரையோ புகழையோ விரும்பாத இந்த அன்னைக்கு, 2010 ஆம் ஆண்டு தேகாந்த நிலையில் கௌரவ கலாநிதிப் பட்டம் வழங்கியதன் மூலம் யாழ்ப்பாணப் பல்கலைக்கழகம் தனக்குப் பெருமை தேடிக் கொண்டது.`}
                </p>
              </div>
            ) : (
              <div className=' pb-6 text-justify text-[14px] mt-3'>
                <label className='text-[16px] font-semibold'>Few memories of the founder</label>

                <p className='mt-3'>
                  {`“Late Dr.Annaluxmi Sinnathambi Amma is a person who led a life for the sake of others, not for herself”
                  Every moment thousands of people are born and pass away in this world. But it is a rarity to see people who dedicate themselves for the sake of other by enriching others’ lives by being the medicines themselves. Among them Annaluxmy Sinnathamby is one of them who had been living with us till 11.09.2006 and have been living in our hearts forever. She dedicated herself towards making the visually handicapped children equal to everyone in the world and found successful when they were left in the lurch without knowing how to survive in this world.`}
                </p>

                <p className='mt-3'>
                  {`The educational activities performed by her as a sole individual are beyond expression. If we happen to delete her name form the ‘history of education for the Tamil speaking Sri Lankans’ we may visualize a huge vacuum. Those who love humanitarian service, those who think and speak about humanity should know about this Amma and her humane services to a certain extent.`}
                </p>

                <div className='flex justify-center items-center pb-6 mt-3'>
                  <img src="/photos/founder/fd658.jpg" className='  md:w-[588px] w-[350px] lg:h-60 h-52' alt=''/>
                </div>

                <p className='mt-3'>
                  {`She was born in the beautiful village called Maviddapuram in the Northern part of Jaffna as the 7th child of Mr.Sinnathamby and Mrs.Thaiyalpillai on the 1st January, 1937. Parents proudly named this beautiful child as Annaluxmi. As the youngest in the family, she was petted well. She led a happy life by being the youngest sister for the three brothers, Rasaiah, Singaraja and Kanthaiah and the three sisters Rasamma, Thangaratnam and Annamuthu.`}
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}