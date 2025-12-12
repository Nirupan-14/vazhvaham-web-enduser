"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import "./globals.css";
import { useState } from "react";
import RootLayout from "./HomeLayout";

export default function Layout(props: any) {
  const [language, setLanguage] = useState("english");

  function changeLanguage(lang: any) {
    setLanguage(lang);
  }

  return (

    <RootLayout params={{language: language}} setLanguage={(lang: any) => changeLanguage(lang)}>
      {props.children}
    </RootLayout>
  )
}