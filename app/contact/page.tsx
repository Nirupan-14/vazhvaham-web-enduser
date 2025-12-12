"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useRef } from 'react';
import { MdLocalPhone, MdWhatsapp } from "react-icons/md";
import { IoLocationSharp, IoMail } from "react-icons/io5";
import Map from '@/components/Map';
import { RxCross2 } from "react-icons/rx";
import ReCAPTCHA from 'react-google-recaptcha';
import { UseTask } from '../HomeLayout';
import Banner from '@/components/Banner';

export default function Page() {
  const language = UseTask().language;
  const [isPopupVisible, setPopupVisible] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA | null>(null);

  /* const handleSubmit = () => {
    // Perform form validation here before showing reCAPTCHA
    setPopupVisible(true);
  };
 */
  const handleClosePopup = () => {
    setPopupVisible(false);
  };


  return (
    <div className='pt-[154px] sm1:pt-[128px] lg:pt-[72px]'>
      <div className='bg-grid lg:pt-12 md:pt-6'>
        <div className='bg-white lg:mx-20 sm:mx-12'>
          <div className='md:px-24 xl:px-44 sm:px-12 px-4 py-10 text-[15px] text-gray-900'>
            <h2 className='text-bg-blue text-center text-[35px] lg:pb-12 pb-6 font-bold bottom-to-top px-4'>
            {language === 'tamil' ? 'எங்களுடன் தொடர்பு கொள்ள' : 'CONNECT WITH US'}
            </h2>
            <div className='grid md:grid-cols-2 grid-cols-1  gap-12 lg:pb-12 pb-6'>
              <div className='text-[15px]'>
                <div className=''>
                  <div className='flex gap-4 py-4'>
                    <IoLocationSharp className='text-[22px]' />
                    {language === 'tamil' ? (
                      <div>
                        <p><b>“வாழ்வகம்”</b></p>
                        <p>விழிப்புல வலுவிழந்தோர் இல்லம்.</p>
                        <p>சபாபதிப்பிள்ளை வீதி,</p>
                        <p>சுன்னாகம்.</p>
                        <p>இலங்கை.</p>
                      </div>
                    ) : (
                      <div>
                        <p><b>“Vaazhvaham”</b></p>
                        <p>Home for the visually handicapped.</p>
                        <p>Sabapathy pillai veethy,</p>
                        <p>Chunnakam.</p>
                        <p>SriLanka.</p>
                      </div>
                    )}
                  </div>

                  <div className='flex gap-4 py-4'>
                    <MdLocalPhone className='text-[22px]' />
                    <div>
                      <p>+94 21 224 0146</p>
                      <p>+94 21 224 0236</p>
                      <p>+94 76 828 6331</p>
                    </div>
                  </div>

                  <div className='flex gap-4 py-4'>
                    <MdWhatsapp className='text-[22px]' />
                    <div>
                      <p>+94 76 828 6331</p>
                    </div>
                  </div>

                  <div className='flex gap-4 py-4'>
                    <IoMail className='text-[22px]' />
                    <p>vaazhvaham1988@gmail.comm</p>
                  </div>
                </div>
              </div>

              <div>
                <Banner full={true} />
              </div>

              {/* <div>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <p className='pb-2'>First name*</p>
                    <input type="text" className="w-full p-2 border-b-2 border-grid focus:outline-none" />
                  </div>
                  <div>
                    <p className='pb-2'>Last name*</p>
                    <input type="text" className="w-full p-2 border-b-2 border-grid focus:outline-none" />
                  </div>
                </div>

                <div className='grid grid-cols-2 py-8 gap-4'>
                  <div>
                    <p className='pb-2'>Email*</p>
                    <input type="email" className="w-full p-2 border-b-2 border-grid focus:outline-none" />
                  </div>
                  <div>
                    <p className='pb-2'>Phone*</p>
                    <input type="text" className="w-full p-2 border-b-2 border-grid focus:outline-none" />
                  </div>
                </div>

                <div className='grid grid-cols-1'>
                  <div>
                    <p className='pb-2'>Subject</p>
                    <input type="text" className="w-full p-2 border-b-2 border-grid focus:outline-none" />
                  </div>
                </div>

                <div className='grid grid-cols-1 py-8'>
                  <div>
                    <p className='pb-2'>Message</p>
                    <textarea className="w-full p-2 border-b-2 border-grid focus:outline-none" rows={3}></textarea>
                  </div>
                </div>

                <div className='flex justify-center'>
                  <button onClick={handleSubmit} className='py-2 w-full transition duration-200 hover:rounded-3xl hover:bg-grid text-red1 hover:text-green1'>Submit</button>
                </div>
              </div> */}

            </div>
            <Map />
          </div>
        </div>
      </div>

      {/* Popup Component */}
      {isPopupVisible && (
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-20 m-2'>
        <div className='bg-white md:p-6  p-2 text-center text-black relative'>
          <button
            onClick={handleClosePopup}
            aria-label="Close"
            className='absolute md:top-6 md:right-6 top-2 right-2' // Aligns button to top-right corner
          >
            <RxCross2 className='text-[24px] hover:text-red-500' />
          </button>
          <div className='lg:py-12   lg:px-24'>
            <h3 className='text-[32px] font-semibold'>Verification</h3>
            <p className="text-[16px] pt-4 pb-12">{`Please confirm you're human.`}</p>
            <ReCAPTCHA
              sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Replace with your actual site key
              ref={recaptchaRef}
            />
          </div>
        </div>
      </div>

      )}
    </div>
  );
}
