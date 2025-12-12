// components/Header.tsx
"use client"; // Mark this file as a Client Component
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import Link from 'next/link';

import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { usePathname, useRouter } from 'next/navigation'; // Import usePathname to access the current route
import English from '../app/Configs/Language/English';
import Tamil from '../app/Configs/Language/Tamil';

export default function Header(props: any) {
  console.log('Header', props);
  const router = useRouter();
  // State to manage mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname(); // Get the current path

  // Toggle mobile menu open/close state
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Function to check if the link is active
  const isActiveLink = (path: string) => pathname === path;

  function setLanguage(language: any) {props.setLanguage(language); console.log(props.language)};

  return (
    <header className='bg-bg-blue fixed top-0 left-0 w-full z-50 shadow-md px-4 lg:px-0 text-white'>
      {/* Desktop View */}
      <div className='lg:justify-between hidden lg:flex'>

        {/* Logo Section */}
        <div className='flex justify-start'>
          <div className="flex items-center pl-[3rem] cursor-pointer" onClick={() => {router.replace('/')}}>
            <img src="/photos/Logo.PNG" alt="Logo" width={40} height={40} />
            <span className="text-[28px] pl-4 font-bold hover:text-blue-300 transition-colors duration-300">
              {props.language === 'tamil' ? Tamil.header_title : English.header_title}
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-2 lg:gap-3 xl:gap-6">
          <ul className="flex gap-2 lg:gap-3 xl:gap-6 text-[15px] font-avenir-light">

            <li className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/') ? ` text-blue-300 xl:font-bold ${props.language === 'english' && 'text-[16px]'}` : ''}`}>
              <Link href="/">{props.language === 'tamil' ? Tamil.Header_home_opt_lbl : English.Header_home_opt_lbl}</Link>
            </li>

            <li id="wwaDropdownHoverButton" data-dropdown-toggle="wwaDropdownHover" data-dropdown-trigger="hover" className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${(isActiveLink('/about') || isActiveLink('/history') || isActiveLink('/founder')) ? " text-blue-300" : ''}`}>
              {props.language === 'tamil' ? Tamil.Header_wwa_opt_lbl : English.Header_wwa_opt_lbl}

              <div id="wwaDropdownHover" className="z-[100] hidden absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44">
                <ul className="py-2 text-sm text-blue-900" aria-labelledby="wwaDropdownHoverButton">
                  <li className={`block px-4 py-2 hover:bg-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/about') ? ' 2 bg-blue-300 text-blue-900 font-bold text-[16px]' : ''}`}>
                    <Link href="/about">{props.language === 'tamil' ? Tamil.Header_wwa_sub_ab_lbl : English.Header_wwa_sub_ab_lbl}</Link>
                  </li>

                  <li className={`block px-4 py-2 hover:bg-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/history') ? ' bg-blue-300 text-blue-900 font-bold text-[16px]' : ''}`}>
                    <Link href="/history">{props.language === 'tamil' ? Tamil.Header_wwa_sub_hst_lbl : English.Header_wwa_sub_hst_lbl}</Link>
                  </li>

                  <li className={`block px-4 py-2 hover:bg-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/founder') ? ' bg-blue-300 text-blue-900 font-bold text-[16px]' : ''}`}>
                    <Link href="/founder">{props.language === 'tamil' ? Tamil.Header_wwa_sub_fnd_lbl : English.Header_wwa_sub_fnd_lbl}</Link>
                  </li>
                </ul>
              </div>
            </li>

            <li className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/event') ? ` text-blue-300 xl:font-bold ${props.language === 'english' && 'text-[16px]'}` : ''}`}>
              <Link href="/event">{props.language === 'tamil' ? Tamil.Header_event_opt_lbl : English.Header_event_opt_lbl}</Link>
            </li>

            <li id="nwsDropdownHoverButton" data-dropdown-toggle="nwsDropdownHover" data-dropdown-trigger="hover" className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${(isActiveLink('/news') || isActiveLink('/publication')) ? " text-blue-300" : ''}`}>
              {props.language === 'tamil' ? Tamil.Header_news_opt_lbl : English.Header_news_opt_lbl}

              <div id="nwsDropdownHover" className="z-[100] hidden absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44">
                <ul className="py-2 text-sm text-blue-900" aria-labelledby="nwsDropdownHoverButton">
                  <li className={`block px-4 py-2 hover:bg-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/about') ? ' 2 bg-blue-300 text-blue-900 font-bold text-[16px]' : ''}`}>
                    <Link href="/news">{props.language === 'tamil' ? Tamil.Header_news_opt_lbl : English.Header_news_opt_lbl}</Link>
                  </li>

                  <li className={`block px-4 py-2 hover:bg-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/publication') ? ' bg-blue-300 text-blue-900 font-bold text-[16px]' : ''}`}>
                    <Link href="/publication">{props.language === 'tamil' ? Tamil.Header_publ_opt_lbl : English.Header_publ_opt_lbl}</Link>
                  </li>
                </ul>
              </div>
            </li>

            <li className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/gallery') ? ` text-blue-300 xl:font-bold ${props.language === 'english' && 'text-[16px]'}` : ''}`}>
              <Link href="/gallery">{props.language === 'tamil' ? Tamil.Header_gallery_opt_lbl : English.Header_gallery_opt_lbl}</Link>
            </li>

            <li className={`hover:text-blue-300 transition-colors duration-300 ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/contact') ? ` text-blue-300 xl:font-bold ${props.language === 'english' && 'text-[16px]'}` : ''}`}>
              <Link href="/contact">{props.language === 'tamil' ? Tamil.Header_contact_opt_lbl : English.Header_contact_opt_lbl}</Link>
            </li>
          </ul>
        </nav>

        {/* Site Language option */}
        <div className="flex items-center gap-2">
          <button className={`text-[13px] ${props.language === 'english' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("english")}} >{English.Header_lang_en_opt_lbl}</button>/
          <button className={`text-[13px] ${props.language === 'tamil' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("tamil")}} >{Tamil.Header_lang_ta_opt_lbl}</button>
        </div>

        {/* Donate Button */}
        <div className="hidden lg:flex h-full">
          <Link
            href="/support"
            className="bg-blue-200 hover:text-blue-800 px-6 text-[16px] font-bold hover:bg-blue-50 w-auto h-[72px] flex items-center justify-center transition duration-300 ease-in-out text-blue-950"
          >
            {props.language === 'tamil' ? Tamil.Header_support_btn_lbl : English.Header_support_btn_lbl}
          </Link>
        </div>
      </div>

      {/* Mobile View */}
      <div className='lg:hidden'>
        <div className='lg:hidden flex justify-between items-center sm1:py-4 py-4'>
          {/* Logo */}
          <div className="flex items-center">
            <img src="/photos/Logo.PNG" alt="Logo" width={40} height={40} />
            <span className="text-[28px] pl-4 font-bold hover:text-blue-300 transition-colors duration-300">
            {props.language === 'tamil' ? Tamil.header_title : English.header_title}
            </span>
          </div>

          {/* Site Language option */}
          <div className="sm1:flex items-center gap-2 hidden">
            <button className={`text-[13px] ${props.language === 'english' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("english")}} >{English.Header_lang_en_opt_lbl}</button>/
            <button className={`text-[13px] ${props.language === 'tamil' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("tamil")}} >{Tamil.Header_lang_ta_opt_lbl}</button>
          </div>


          {/* Menu Toggle Icon */}
          <div onClick={toggleMenu} className="cursor-pointer">
            {menuOpen ? (
              <AiOutlineClose size={30} />
            ) : (
              <AiOutlineMenu size={30} />
            )}
          </div>
        </div>

         {/* Site Language option */}
         <div className="flex items-center gap-2 sm1:hidden">
          <button className={`text-[13px] ${props.language === 'english' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("english")}} >{English.Header_lang_en_opt_lbl}</button>/
          <button className={`text-[13px] ${props.language === 'tamil' ? 'text-blue-300 font-bold text-[16px]' : 'text-white'}`} onClick={() => {setLanguage("tamil")}} >{Tamil.Header_lang_ta_opt_lbl}</button>
        </div>


        <div className='py-2 lg:hidden'>
          <Link href="/support" onClick={toggleMenu}>
            <div className="bg-blue-200 hover:text-blue-800 px-6 py-2 text-[16px] font-bold hover:bg-blue-100 flex items-center justify-center transition duration-300 ease-in-out text-blue-950">
              {props.language === 'tamil' ? Tamil.Header_support_btn_lbl : English.Header_support_btn_lbl}
          </div>
          </Link>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="lg:hidden flex flex-col items-center bg-bg-blue text-white space-y-4 py-4">
            <ul className="flex flex-col justify-center items-center space-y-4 text-[16px]">
              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/">{props.language === 'tamil' ? Tamil.Header_home_opt_lbl : English.Header_home_opt_lbl}</Link>
              </li>

              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/about') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/about">{props.language === 'tamil' ? Tamil.Header_wwa_opt_lbl : English.Header_wwa_opt_lbl}</Link>
              </li>

              {/* <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/support') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/support">{props.language === 'tamil' ? Tamil.Header_support_opt_lbl : English.Header_support_opt_lbl}</Link>
              </li> */}

              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/event') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/event">{props.language === 'tamil' ? Tamil.Header_event_opt_lbl : English.Header_event_opt_lbl}</Link>
              </li>

              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/news') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/news">{props.language === 'tamil' ? Tamil.Header_news_opt_lbl : English.Header_news_opt_lbl}</Link>
              </li>

              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/gallery') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/gallery">{props.language === 'tamil' ? Tamil.Header_gallery_opt_lbl : English.Header_gallery_opt_lbl}</Link>
              </li>

              <li className={`hover:text-blue-300 transition-colors duration-300 text-center ${props.language === 'tamil' && 'text-[12px]'} ${isActiveLink('/contact') ? ' text-blue-300 font-bold text-[16px]' : ''}`}>
              <Link href="/contact">{props.language === 'tamil' ? Tamil.Header_contact_opt_lbl : English.Header_contact_opt_lbl}</Link>
              </li>
            </ul>
          </nav>
        )}
      </div>

    </header>
  );
}
