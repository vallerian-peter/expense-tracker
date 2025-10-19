import React from 'react'
import { BsCheck2, BsCheck2Circle } from 'react-icons/bs'

const LandingPageInfoCards = () => {
    const infoLists = [
        {
            'title': 'Free For Now',
            'id': 1,
        },
        {
            'title': 'Pay as you go',
            'id': 2
        },
        {
            'title': 'Affordable Subscription <Later*>',
            'id': 3
        }
    ]

  return (
    <div className='flex flex-row gap-5 flex-wrap mt-15'>
      {
        infoLists.map((info) => (
           <div key={info.id} className='h-full w-40 flex flex-col text-center items-center justify-between'>
                <i className='text-[#8f8f8f]'>
                    <BsCheck2Circle />
                </i>
                <div className='text-[#8f8f8f] mt-3'>{info.title}</div>
           </div>
        )
    )}
    </div>
  )
}

export default LandingPageInfoCards
