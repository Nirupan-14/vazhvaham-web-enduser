"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function Footer(props: any) {
  const contactInfo = {
    address: {ta: "சபாபதிப்பிள்ளை வீதி", en: "Sabapathipillai Road"},
    city: {ta: "சுன்னாகம்", en: "Chunnakam"},
    email: "vaazhvaham1988@gmail.com",
    phone: "+94 21 224 0146"
  };

  const socialLinks = {
    facebook: "https://www.facebook.com/profile.php?id=100011158722105",
    whatsapp: "https://wa.me/+94768286331"
  };

  return (
    <footer>
      <div className='bg-grid text-bg-blue md:flex md:justify-center md:gap-12 lg:gap-24 pl-4 md:pl-0 text-center md:text-start py-10'>
        <div className='text-[13px] lg:text-[13px]'>
          <h2 className='text-[18px] lg:text-[18px] font-extrabold pb-4 md:pt-4'>
            {props.language === 'tamil' ? 'தொடர்பு கொள்ள' : 'CONTACT US'}
          </h2>
          <p>{props.language === 'tamil' ? contactInfo.address.ta : contactInfo.address.en},</p>
          <p className='py-2'>{props.language === 'tamil' ? contactInfo.city.ta : contactInfo.city.en}.</p>
          <a href={`mailto:${contactInfo.email}`} className="hover:underline">{contactInfo.email}</a>
        </div>

        <div className='text-[13px] lg:text-[13px]'>
          <h2 className='text-[18px] lg:text-[18px] font-extrabold pb-4 pt-4'>
            {props.language === 'tamil' ? 'எங்களுடன் இணைய' : 'CONNECT WITH US'}
          </h2>
          <div className='flex flex-col gap-2 items-center md:items-start'>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className='flex gap-1 items-center text-center md:text-start'>
              <FaFacebookF className='text-[15px]' />
              <p>Facebook</p>
            </a>
            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className='flex gap-1 items-center text-center md:text-start'>
              <FaWhatsapp className='text-[15px]' />
              <p>Whatsapp</p>
            </a>
          </div>
        </div>

        <div className='text-[13px] lg:text-[13px]'>
          <h2 className='text-[18px] lg:text-[18px] font-extrabold pb-4 pt-4'>
            {props.language === 'tamil' ? 'கொள்கைகள்' : 'POLICIES'}
          </h2>
          <Link href="/#" className="hover:underline">
            {props.language === 'tamil' ? 'விதிமுறைகள் & நிபந்தனைகள்' : 'Terms & Conditions'}
          </Link>
          <p className='py-2'>
            <Link href="/#" className="hover:underline">
              {props.language === 'tamil' ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}
            </Link>
          </p>
        </div>
      </div>

      <div className='bg-bg-blue py-6 text-[18px] lg:text-[18px] font-extrabold text-white text-center flex items-center justify-center uppercase'>
        {props.language === 'tamil' ? 'பதிவுசெய்யப்பட்ட தொண்டு எண்' : 'Registered Charity Number'}: {contactInfo.phone}
      </div>
      <div className='bg-[#636362] py-2 text-[13px] lg:text-[13px] font-light text-center'>
        © 2025 by Vaazhvaham. Powered and secured by SRIT
      </div>
    </footer>
  );
}
