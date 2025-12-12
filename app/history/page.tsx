"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import Link from 'next/link';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';
import { UseTask } from '../HomeLayout';


export default function page() {
  const language = UseTask().language;

  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px]'>
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className='md:px-32 lg:px-44  sm:px-12 px-4 py-10  text-[15px] text-gray-950'>
            <h2 className='text-bg-blue text-center text-[35px] pb-12 font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? Tamil.hst_heading_txt : English.hst_heading_txt}
            </h2>

            {language === 'tamil' ? (
              <div className='text-justify'>
              <p>
              கண் பார்வை இழப்பு அல்லது பாதிப்பு ஒருவருக்குப் பல்வேறு காரணங்களால் ஏற்படக்கூடும். அவ்வாறு ஒருவர் தன் கண் பார்வையை இழந்துவிட்டால் அத்தோடு அவரின் வாழ்வே முடிந்துவிட்டது என கருதுவது முற்றிலும் தவறானது. பார்வையற்றவர்களாலும் இவ்வுலகில் மகிழ்ச்சியாக, கௌரவமாக வாழமுடியும் என்பது இன்று ஆணித்தரமாக நிரூபிக்கப்பட்டுள்ளது. இவர்களின் இவ்விதமான நல்வாழ்வுக்குக் கல்விமிக மிக இன்றியமையாதது என்பதை நாம் ஒருபோதும் மறந்துவிடக்கூடாது. கண்களின் இழப்பைக் கல்வியால் மட்டுமே ஈடுசெய்யமுடியும்.
              <br></br><br></br>
              எனினும், இன்றும் கூட நம் சமூகத்தில் கல்வி வாய்ப்புக் கிடைக்காத விழிப்புல வலுவிழந்த பிள்ளைகள் பலர் வாழ்ந்துகொண்டுதானிருக்கின்றனர். இவர்களின் பெற்றோர்களில் பெரும்பாலானவர்கள் இப்பிள்ளைகளை எவ்வாறு வழிநடத்துவது? இவர்களுக்கு எவ்வாறு கல்வியூட்டுவது என்பவை தொடர்பான விழிப்புணர்வு அற்றவர்களாக அல்லது மிகக் குறைந்தவர்களாகவே உள்ளனர். இந்நிலையில், இவ்வாறான பிள்ளைகளைத் தேடிக் கண்டறிந்து, இவர்களுக்குப் பொருத்தமான கல்வி வாய்ப்புக்களையும் இதர வாய்ப்புக்களையும் பெற்றுக்கொடுப்பதன் மூலம் இவர்களையும் கௌரவமான, பயன் மிக்க பிரஜைகளாக்கும் நோக்குடனேயெ <b>வாழ்வகம்</b> ஸ்தாபிக்கப்பட்டது.
              </p>
              <br></br>
              <p>
              இலங்கை வாழ் தமிழ் பேசும் விழிப்புல வலுவிழந்த பிள்ளைகளின் கல்வி வளர்ச்சியில் காத்திரமான பங்காற்றிய ஒப்பற்ற ஆசிரியையான <b>கலாநிதி அன்னலட்சுமி சின்னத்தம்பி</b> அவர்களின் அரும் முயற்சியால் வாழ்வகம் <b>29.06.1988</b> அன்று தெல்லிப்பளையில் உதயமாயிற்று.
              </p>

              <div className='flex justify-center items-center py-6'>
                <img src="/photos/history/2.jpg" className='pr-6 lg:h-60 h-52' alt=''/>
                <img src="/photos/founder/fd658.jpg" className='lg:h-60 h-52' alt=''/>
              </div>

              <p>{`தெல்லிப்பளை காசி விநாயகர் ஆலயத்துக்கு அருகாமையிலுள்ள வாடகை வீடொன்றில் பதின்மூன்று பிள்ளைகளுடன் வாழ்வகத்தின் பணிகள் ஆரம்பமாயின. எனினும், அன்றைய யுத்த சூழ்நிலை காரணமாக 1990 ஆம் ஆண்டு வாழ்வகம் அங்கிருந்து இடம்பெயர நேர்ந்தது.`}
              <br></br><br></br>
              {`மீண்டும் 1992 ஆம் ஆண்டு உடுவில் மல்வம் பகுதியில் வாடகை வீடொன்று பெறப்பட்டு அங்கு வாழ்வகத்தின் பணிகள் தொடரலாயின. இருந்தபோதிலும் 1995 ஆம் ஆண்டு மீண்டுமொரு பாரிய இடப்பெயர்வைச் சந்திக்க நேர்ந்தது. கூடவே பெருமளவு பொருள் இழப்புக்களும் ஏற்பட்டன. வாழ்வகத்தின் அன்றைய தலைவரும் ஸ்தாபகருமான கலாநிதி அன்னலட்சுமி சின்னத்தம்பி அம்மையார் இந்த இடப்பெயர்வுகளைக் கண்டு சற்றேனும் மனம் தளரவில்லை. மானிப்பாய் சத்தியசாயி சமிதியினரின் உதவியோடு மானிப்பாயில் வீடொன்று வாழகைக்குப் பெறப்பட்டு 1997 ஆம் ஆண்டு வாழ்வகத்தின் பணிகள் மீண்டும் அங்கு ஆரம்பமாயின. இவ்வேளையில், செஞ்சொற்செல்வர் கலாநிதி ஆறு. திருமுருகன் அவர்கள் மேற்கொண்ட அரும் முயற்சியின் பயனாக லண்டனிலுள்ள தமிழ் அனாதைகள் நம்பிக்கை நிதியத்தினரிடமிருந்து, வாழ்வகத்துக்கெனச் சொந்தமாக ஒரு காணியைக் கொள்வனவுசெய்வதற்கென ஒரு தொகை பணம் நன்கொடையாகக் கிடைக்கப்பெற்றது. இதன் பயனாக, வாழ்வகம் 2003 ஆம் ஆண்டு தற்போதய அதன் சொந்த வதிவிடத்தில் நிலைநிறுத்தப்பட்டது.`}
              </p>

              <div className='flex justify-center items-center py-6'>
                <img src="/photos/history/1.jpg" className='pr-6 h-96' alt=''/>
              </div>

            </div>
            ) : (
              <div className='text-justify'>
                <p>
                {`Eyesight loss or damage can happen to a person due to various reasons. It is completely wrong to assume that if a person loses his eyesight, his life is over. It has been proved today that even the blind can live happily and with honor in this world. We must always remember that education is vital to their well-being. Loss of eyes can only be compensated by education.`}
                <br></br><br></br>
                {`However, even today, there are still many visually impaired children living in our society who do not have access to education. Most of these parents have no or very little awareness of How to lead these children and how to educate them. In this case, <b>Vaazhvaham</b> was established to find such children and make them honorable and useful citizens by providing them with suitable educational opportunities and other opportunities.`}
                </p>
                <br></br>
                <p>
                <b>Dr. Annaluxmi Sinnathamby</b>, an incomparable teacher who played a vital role in the educational development of the Tamil-speaking visually impaired children of Sri Lanka, came into existence on <b>29.06.1988</b> in Thellipalai.
                </p>

                <div className='flex justify-center items-center py-6'>
                  <img src="/photos/history/2.jpg" className='pr-6 lg:h-60 h-52' alt=''/>
                  <img src="/photos/founder/fd658.jpg" className='lg:h-60 h-52' alt=''/>
                </div>

                <p>{`The establishment work began with thirteen children in a rented house near the Thellipalay Kasi Vinayagar Temple. However, due to the war situation of that time, Vaazhvaham had to be shifted from there in 1990. Again in 1992, a rented house was obtained in the Malvam area of ​​Uduvil and the establishment work continued there.`}
                <br></br><br></br>
                {`However, in 1995 again had to meet another massive displacement. There were also huge material losses. Dr. Annaladsumy Sinnathamby the leader and founder of Vaazhvaham, was not disheartened by these displacements. With the help of the Manipai Sathyasai Samiti, a house was rented in Manipai and in 1997 the work of Vaazhvaham was resumed there. Meanwhile, Chenchotselvar Dr.Aru.Thirumurugan's efforts, a sum of money was received from the Tamil Orphans' Trust fund in London to purchase a plot of land for vaazhvaham. As a result, the vaazhvaham was established in 2003 at its present residence.`}
                </p>

                <div className='flex justify-center items-center py-6'>
                  <img src="/photos/history/1.jpg" className='h-96' alt=''/>
                </div>

              </div>
            )}

            <div className='flex justify-center items-center  '>
              <Link href='/history'>
                <button className='bg-bg-blue px-6 py-2 text-[14px] rounded-3xl text-white  hover:opacity-50' type='button'>
                  {language === 'tamil' ? Tamil.fnd_heading_txt : English.fnd_heading_txt}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}