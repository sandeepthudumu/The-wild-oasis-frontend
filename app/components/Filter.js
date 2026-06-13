"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import React from "react";

export default function Filter() {
  const searchParams = useSearchParams(); // ✅ lowercase
  const router = useRouter();
  const pathname = usePathname();

  const  activeFilter = searchParams.get("capacity") ?? "all"
  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);

    // ✅ Add '?' before query string
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="bg-primary-800 flex">
      <Button
filter="all"
handleFilter={handleFilter}
activeFilter={activeFilter}
      >
        All cabins
      </Button>
      <Button
    filter="small"
handleFilter={handleFilter}
activeFilter={activeFilter}
      >
        1-3 guests
      </Button>
      <Button
filter="medium"
handleFilter={handleFilter}
activeFilter={activeFilter}
      >
        4-7 guests
      </Button>
      <Button
filter="large"
handleFilter={handleFilter}
activeFilter={activeFilter}
      >
        8-12 guests
      </Button>
    </div>
  );
}
function Button({filter,handleFilter,activeFilter,children}){
  return <button 
  className={`px-5 py-2 hover:bg-slate-700 
  ${filter ===activeFilter ? "bg-slate-700 text-white":"" } `} 
  onClick={()=>handleFilter(filter)}>
{children}
  </button>
}
