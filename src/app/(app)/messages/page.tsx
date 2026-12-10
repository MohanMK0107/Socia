import ChatView from '@/components/Messages/ChatView'
import MessageSidebar from '@/components/Messages/MessageSidebar'
import NewChat from '@/components/Messages/NewChat'
import React from 'react'

const page = () => {
  return (
    <div className='w-full h-full grid grid-cols-[25%_75%] '>
      <MessageSidebar/>
      <ChatView/>
      {/* <NewChat/> */}
    </div>
  )
}

export default page