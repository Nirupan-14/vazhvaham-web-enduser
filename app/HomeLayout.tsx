/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import localFont from "next/font/local";
import "../app/globals.css";
import { RiFacebookFill } from 'react-icons/ri';
import { FaWhatsapp } from 'react-icons/fa';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { createContext, useContext } from "react";

// Load custom fonts
const geistSans = localFont({
  src: "../app/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../app/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const ChildrenContext = createContext({language: "english"});

export const metadata: Metadata = {
  title: "Vaazhvaham",
  description: "Created by Sinthuja",
};

export function UseTask() {
  return useContext(ChildrenContext);
}

export default function RootLayout(props: {
  children: React.ReactNode,
  params: {
    language: string
  },
  setLanguage: any
}) {

  return (
    <html lang="en">
      <head>
        <title>Vaazhvaham</title>
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Header */}
        <Header language={props.params.language} setLanguage={(lang: any) => props.setLanguage(lang)} />

        <ChildrenContext.Provider value={{language: props.params.language}}>
          {props.children}
        </ChildrenContext.Provider>

        {/* Social Media Icons (Fixed to the right of the screen) */}
        <div className="relative">
          <div className="fixed top-1/2 right-0 hidden lg:flex">
            <div className="w-20 flex flex-col justify-center items-center py-8 bg-blue-900 shadow-lg space-y-4">
              <a title="Facebook" href="https://www.facebook.com/profile.php?id=100011158722105" target="_blank" rel="noopener noreferrer">
                <RiFacebookFill className="text-blue-100 text-xl" />
              </a>
              <a title="Whatsapp" href="https://wa.me/+94768286331" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="text-blue-100 text-xl" />
              </a>
            </div>
          </div>
        </div>

        <Footer language={props.params.language}/>
      </body>
    </html>
  );
}