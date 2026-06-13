import React from 'react'
import DateSelector from './DateSelector'
import ReservationForm from './ReservationForm'
import { getBookedDatesByCabinId, getSettings } from '../_lib/data-service'

async function Reservation({cabin}) {
  const [settings,bookedDates]= await Promise.all([

    getSettings(),
    getBookedDatesByCabinId(cabin.id)

  ])
  return (
    <div>
          <div className=" grid grid-cols-1 border border-primary-800 min-h-[500px]">
        <DateSelector settings={settings} bookedDates={bookedDates} cabin={cabin}/>
        <ReservationForm cabin={cabin}/>
      </div>
    </div>
  )
}

export default Reservation;