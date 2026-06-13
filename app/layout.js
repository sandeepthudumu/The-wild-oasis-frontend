
import Header from "@/app/components/Header";

import "@/app/_styles/globals.css"
import { ReservationProvider } from "@/app/components/ReservationContext";


// import {Josefins_sans}  from  "next/font/google"

// const josefins =Josefins_sans({
//   subset:["latin"],
//   display:"swap"
// })
export const metadata= {
title :{
  template :"%s /The Wild Oasis",
  default :
  "welcome / The wild Oasis"
},
description :
  "Luxurious  cabin hotels ,located in the heart of the indian dolomites ,surrounded by beautiful moutains and dark forest"


}

export default function RootLayout({children}) {
  return (
    <html lang="en">
   
      <body className="
      bg-primary-950 antialiased text-primary-100 min-h-screen flex flex-col relative font-mono">
        <Header/>
<div className="flex-1 px-8 py-12 ">
<main className=" max-w-7xl mx-auto">
<ReservationProvider>
  {children}
</ReservationProvider>
</main>
</div>


      </body>

    </html>
  );
}
