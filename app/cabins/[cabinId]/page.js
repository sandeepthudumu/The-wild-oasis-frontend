import { getCabin, getCabins } from "@/app/_lib/data-service";
import Cabin from "@/app/components/Cabin";
import Reservation from "@/app/components/Reservation";
import Spinner from "@/app/components/Spinner";

import { Suspense } from "react";

// to delete the unused imported use shift +alt +o

// export const metadata= {
//     title : "cabin",
// }

export async function generateMetadata({params}){
const {name} = await getCabin(params.cabinId) ?? {};
return {title :`Cabin ${name}`}
}

export async function generateStaticParams(){
  const cabins =await getCabins();
const ids = cabins.map((cabin)=>({
  cabinId:cabin.id.toString(),
}))
      return ids

}

export default async function Page({params}) {
     const cabin =await getCabin(params.cabinId)
  //      const settings = await getSettings()
  //  const bookedDates = await getBookedDatesByCabinId(params.cabinId)


 

 
  return (
    <div className="max-w-6xl mx-auto mt-8">
<Cabin cabin={cabin}/>

      <div >
        <h2 className="text-5xl font-semibold text-yellow-700 text-center mb-10 ">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
   
      </div>
      <Suspense fallback={<Spinner/>}>
<Reservation cabin={cabin}/>
      </Suspense>

    </div>
     
  );
}
