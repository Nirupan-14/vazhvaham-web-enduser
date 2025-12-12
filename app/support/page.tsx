"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import Link from 'next/link';
import { UseTask } from '../HomeLayout';
import Tamil from '../Configs/Language/Tamil';
import English from '../Configs/Language/English';


export default function page() {
  const language = UseTask().language;

  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px] bg-grid'  >
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className=' md:px-24 xl:px-44 sm:px-12 px-4 py-10  text-[15px] text-gray-900'>
            <h2 className='text-bg-blue text-center text-[35px] font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? Tamil.suprt_heading_txt : English.suprt_heading_txt}
            </h2>

            <h5 className='text-grey text-center pb-12 font-bold bottom-to-top capitalize'>
              {language === 'tamil' ? "எங்களுடன் ஈடுபடுங்கள்! உங்கள் ஆதரவு முக்கியமானது." : "Get involved with us! Your Support Matters."}
            </h5>

            <div className='text-justify pb-12 px-4'>
              {language === 'tamil' ? (
                <p>
                  உங்களது ஈடுபாடு எந்த ஒரு நிலமைக்கும் முகம் கொடுப்பதற்கும், எமது பணியை சிறப்பாகவும் வெளிப்படைத்தன்மையுடனும் பொறுப்புடனும் முன்னெடுக்க உதவும்.
                </p>
              ) : (
                <p>
                  Your commitment allows us to face any situation, but also to accompany the dynamics of sustainable development, in a responsible, transparent, and effective way, for maximum impact.
                </p>
              )}
            </div>

            <div className='px-4'>
              <div className='grid lg:grid-cols-2 grid-cols-1 md:gap-4 lg:gap-8'>
                <img src="/photos/support/Donate.jpg" className='' alt='support-image'/>

                <div className='text-justify'>
                  <h4 className='text-[22px] font-bold'>
                    {language === 'tamil' ? "நன்கொடைகள்" : 'Donations For'}
                  </h4>

                  <div className='text-[15px]'>
                    {language === 'tamil' ? (
                      <ul className='ml-5 text-[13px]' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li>{`உணவு (குறைந்தபட்ச பங்களிப்பு)`}</li>
                          <ul className='ml-6 pb-4 list-[square] gap-2'>
                            <li>{`காலை உணவு - சைவ உணவுகள் - 10000/-   அசைவ உணவுகள் – 15000/-`}</li>
                            <li>{`மதிய உணவு - சைவ உணவுகள் - 15000/-   அசைவ உணவுகள் – 20000/-`}</li>
                            <li>{`இரவு உணவு - சைவ உணவுகள் - 10000/-   அசைவ உணவுகள் – 15000/-`}</li>
                            <li>{`முழு நாள் - சைவ உணவுகள் - 35000/-   அசைவ உணவுகள் – 45000/-`}</li>
                            <li>{`தேநீர் நேர சிற்றுண்டி – 5000/-`}</li>
                          </ul>
                        <li>கல்வி</li>
                        <li>மருத்துவம்</li>
                        <li>பொதுவானது</li>
                      </ul>
                    ) : (
                      <ul className='ml-5' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li>{`Food (minimum contribution)`}</li>
                          <ul className='ml-6 pb-4 list-[square] gap-2'>
                            <li>{`Breakfast – Vegetarian meals- 10000/-   Non vegetarian meals – 15000/-`}</li>
                            <li>{`Lunch - Vegetarian meals- 15000/-   Non vegetarian meals – 20000/-`}</li>
                            <li>{`Dinner - Vegetarian meals- 10000/-   Non vegetarian meals – 15000/-`}</li>
                            <li>{`Whole day- Vegetarian meals- 35000/-   Non vegetarian meals – 45000/-`}</li>
                            <li>{`Tea time snacks – 5000/-`}</li>
                          </ul>
                        <li>Education</li>
                        <li>Medical</li>
                        <li>Common</li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div className='grid lg:grid-cols-2 grid-cols-1 md:gap-4 lg:gap-8 pt-8'>
                <div className='lg:hidden'>
                  <img src="/photos/support/Fund.jpg" className='' alt='support-image'/>
                </div>

                <div className='text-justify'>
                  <h4 className={`${language === 'tamil' ? 'text-[18px]' : 'text-[22px]'} font-bold`}>
                    {language === 'tamil' ? "கலாநிதி அன்னலட்சுமி சின்னத்தம்பி ஞாபகார்த்த நலன்புரி நிதியம்" : 'Dr.Annaluxmi Sinnathambi Memorial Welfare Fund'}
                  </h4>

                  <div className='text-[15px] pt-4'>
                    {language === 'tamil' ? (
                      <p className='text-[13px]'>
                        {`விழிப்புல வலுவிழந்தோர், அவர்களைச் சார்ந்தோர், ஏனைய விசேட தேவையுடையோர் மற்றும், பொருத்தமான தரப்பினரின்   கல்வி, பொருளாதார நிலையினை மேம்படுத்துவதன்மூலம் அவர்களுக்கு சமூகத்தில் உயர் அந்தஸ்தைப் பெற்றுக்கொடுப்பதே இந்நிதியத்தின் நோக்கமாகும்.  இந்த நோக்கத்தை அடைவதற்குப் பின்வரும் செயற்பாடுகள் மேற்கொள்ளப்படும்.`}
                      </p>
                    ) : (
                      <p>
                        {`The objective of this fund is to give them a high status in the society by improving the educational and economic status of the mentally challenged, their dependents, other special needs and other relevant parties. To achieve this objective the following activities will be undertaken.`}
                      </p>
                    )}

                    {language === 'tamil' ? (
                      <ul className='pt-4 ml-4 text-[13px]' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li className='pb-2'>
                          {`வாழ்வக மாணவர்களின் குடும்பங்களுக்கான நலன்புரித் திட்டங்கள்.(மாணவர்கள் ஆகக் குறைந்தபட்சம் ஓராண்டேனும் வாழ்வகத்தோடு இணைந்திருப்பவர்களாகவும் ஒழுக்காற்று நடவடிக்கைகளுக்கு உட்படாதவர்களாகவும் இருத்தல்வேண்டும்.)`}
                        </li>

                        <li>
                          {`வாழ்வக ஊழியர்கள் மற்றும், முன்னாள் ஊழியர்களுக்கான நலன்புரித்திட்டங்கள். (வாழ்வக நிறுவனத்தில் குறைந்தபட்சம் இரண்டு ஆண்டுகள் பணியாற்றியவர்களும் எவ்வித ஒழுக்காற்று நடவடிக்கைகளுக்கோ அல்லது  குற்றச்சாட்டுகளுக்கோ உட்படாதவர்களுமே இங்கு கருத்திற்கொள்ளப்படுவர்.)`}
                        </li>
                      </ul>
                    ) : (
                      <ul className='pt-4 ml-4' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li className='pb-2'>
                          {`Welfare schemes for families of vaazhvaham students. (Students must be in vaazhvaham for at least one year and not subject to disciplinary action.)`}
                        </li>

                        <li>
                         {` Welfare schemes for vaazhvaham's employees and fomer employees. (Those who have worked for at least two years in the vaazhvaham and have not been subject to any disciplinary action or charges will be considered here.)`}
                        </li>
                      </ul>
                    )}
                  </div>
                </div>

                <div className='hidden lg:flex justify-center items-center bg-[#f3f2f7]'>
                  <img src="/photos/support/Fund.jpg" className='' alt='support-image'/>
                </div>
              </div>

              <div className='grid lg:grid-cols-2 grid-cols-1 md:gap-4 lg:gap-8 pt-8'>
                <div>
                  <img src="/photos/support/Need.jpg" className='' alt='support-image'/>
                </div>

                <div className='text-justify'>
                  <h4 className={`${language === 'tamil' ? 'text-[18px]' : 'text-[22px]'} font-bold`}>
                    {language === 'tamil' ? "தேவைகள்" : 'Requirements'}
                  </h4>

                  <div className='text-[15px] pt-4'>
                    {language === 'tamil' ? (
                      <ul className='ml-4 text-[13px]' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li className='pb-2'>
                          <p>விளையாட்டு மைதானம்</p>
                          <p className='text-[12px]'>{`வாழ்வக பிள்ளைகளுக்கு விளையாட்டு மைதானம் தேவை. துரதிர்ஷ்டவசமாக, இதை அடைவதற்கான எங்கள் முயற்சிகள் இதுவரை வெற்றிபெறவில்லை.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p>சிறப்பு உபகரணங்கள்</p>
                          <p className='text-[12px]'>{`கல்வி, விளையாட்டு மற்றும் பிற சிறப்பு உபகரணங்கள் பார்வையற்ற பிள்ளைகளுக்கு இன்னும் தேவை.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p>சிறப்பு பயிற்சி பெற்ற பணியாளர்கள்</p>
                          <p className='text-[12px]'>{`கல்வி மற்றும் பிற துறைகளில் எங்கள் பிள்ளைகளுக்கு பயிற்சி அளிக்க தகுதியான பணியாளர்கள் பற்றாக்குறை உள்ளது.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p className='text-[12px]'>{`தற்போது விழிப்புல வலுவிழந்தோருக்கான ஒலிப் புத்தகங்கள் தயாரிக்கும் பணியில் ஈடுபட்டுள்ளோம், இருப்பினும் ஒலிப் பதிவுக்காக இந்த புத்தகங்களை படிக்கக்கூடிய நல்ல பணியாளர்கள் தேவை இன்னும் உள்ளது.`}</p>
                        </li>
                      </ul>
                    ) : (
                      <ul className='ml-4' style={{listStyleImage:' url(/photos/icons/bullet4.png)'}}>
                        <li className='pb-2'>
                          <p>Playground</p>
                          <p className='text-[13px]'>{`A playground is needed for the children of vaazhvaham. Our efforts to achieve this have not been successful so far.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p>Special equipments</p>
                          <p className='text-[13px]'>{`Educational, sports, and other special equipment for visually impaired children are still needed.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p>Specially trained personnel</p>
                          <p className='text-[13px]'>{`There is a large lack of suitable personnel to train our children in education and other fields.`}</p>
                        </li>

                        <li className='pb-2'>
                          <p className='text-[13px]'>{`Although we are currently working on making audiobooks for the visually impaired, there is still a need for good personnel who can read these books for audio recording.`}</p>
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div className='grid lg:grid-cols-2 grid-cols-1 md:gap-4 lg:gap-8 pt-8'>
                <div className='lg:hidden'>
                  <img src="/photos/support/volunteer.jpg" className='' alt='support-image'/>
                </div>

                <div className='text-justify flex justify-center items-center'>
                  <h4 className='text-[25px] font-bold'>
                    {language === 'tamil' ? "தன்னார்வ சேவைகள்" : 'Voluntary services'}
                  </h4>
                </div>

                <div className='hidden lg:block'>
                  <img src="/photos/support/volunteer.jpg" className='' alt='support-image'/>
                </div>
              </div>
            </div>
          </div>

          <div className='flex justify-center items-center'>
            <Link href='/event'>
              <button className='bg-bg-blue px-6 py-2 text-[14px] rounded-3xl text-white hover:opacity-50'>
                {language === 'tamil' ? "எங்கள் நிகழ்வுகளைப் பார்க்க" : "SEE OUR EVENTS"}
              </button>
            </Link>
          </div>

          <h3 className='text-center text-bg-blue md:text-[32px] text-[28px] py-[60px] font-bold'>
            {language === 'tamil' ? "நீங்கள் தானம் செய்யக்கூடிய வழிகள்" : "WAYS YOU CAN DONATE"}
          </h3>

          <div className='grid lg:grid-cols-3 grid-cols-1 text-black'>
            <div className='bg-[#49b74866] text-center py-24 px-4 text-[15px]'>
              <div className='text-center flex justify-center pb-4'>
                <img src="/photos/support/bank/com.png" className='h-14' alt='support-image'/>
              </div>

              <div>
                <p>{language === 'tamil' ? "கணக்கு எண்" : "Account Number"}</p>
                <h3 className='text-[22px] pb-4 font-bold'>8107009430</h3>

                <p>{language === 'tamil' ? "கொமர்ஷல் வங்கி" : "Commercial Bank"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "வங்கி குறியீடு" : "Bank code"} – 7056)
                </p>

                <p>{language === 'tamil' ? "சுன்னாகம்" : "Chunnakam"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "கிளை குறியீடு" : "Branch code"} – 107)
                </p>

                <p>({language === 'tamil' ? "Swift குறியீடு" : "Swift code"}: CCEYLKLX)</p>
              </div>
            </div>

            <div className='bg-[#ffc80559] text-center py-24 px-4 text-[15px]'>
              <div className='text-center flex justify-center pb-4'>
                <img src="/photos/support/bank/boc.svg" className='h-14' alt='support-image'/>
              </div>

              <div>
                <p>{language === 'tamil' ? "கணக்கு எண்" : "Account Number"}</p>
                <h3 className='text-[22px] pb-4 font-bold'>7471582</h3>

                <p>{language === 'tamil' ? "இலங்கை வங்கி" : "Bank of Ceylon"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "வங்கி குறியீடு" : "Bank code"} – 7010)
                </p>

                <p>{language === 'tamil' ? "சுன்னாகம்" : "Chunnakam"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "கிளை குறியீடு" : "Branch code"} – 053)
                </p>

                <p>({language === 'tamil' ? "Swift குறியீடு" : "Swift code"}: BCEYLKLX)</p>
              </div>
            </div>

            <div className='bg-[#2ab2e442] text-center py-24 px-4 text-[15px]'>
              <div className='text-center flex justify-center pb-4'>
                <img src="/photos/support/bank/hnb.png" className='h-14' alt='support-image'/>
              </div>

              <div>
                <p>{language === 'tamil' ? "கணக்கு எண்" : "Account Number"}</p>
                <h3 className='text-[22px] pb-4 font-bold'>117010003186</h3>

                <p>{language === 'tamil' ? "ஹட்டன் நேஷனல் வங்கி" : "Hatton National Bank"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "வங்கி குறியீடு" : "Bank code"} – 7083)
                </p>

                <p>{language === 'tamil' ? "சுன்னாகம்" : "Chunnakam"}</p>
                <p className='pb-4'>
                  ({language === 'tamil' ? "கிளை குறியீடு" : "Branch code"} – 117)
                </p>

                <p>({language === 'tamil' ? "Swift குறியீடு" : "Swift code"}: SCHBLILKLX)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
