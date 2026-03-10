import React from 'react'

export default function StoryCarousel({stories}){
  return (
    <div className='flex gap-3 overflow-x-auto py-4'>
      {stories?.map((s,idx)=> (
        <div key={idx} className='w-28 h-28 rounded-full bg-white shadow-md flex-shrink-0 overflow-hidden'>
          {s.mediaType === 'image' ? <img src={s.mediaUrl} alt='' className='w-full h-full object-cover'/> : <video src={s.mediaUrl} className='w-full h-full object-cover'/>}
        </div>
      ))}
    </div>
  )
}
