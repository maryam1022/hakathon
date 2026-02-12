import React, { useEffect, useState } from 'react'
import { dummyPublishedCreationData } from '../assets/assets'
import { Heart } from 'lucide-react'


const useUser = () => ({
  user: { id: '1' },
})

function Community() {
  const [creations, setCreations] = useState([])
  const { user } = useUser()

  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData)
  }

  useEffect(() => {
    if (user) {
      fetchCreations()
    }
  }, [user])

  return (
    <div className="flex-1 h-full w-full flex flex-col gap-4 p-6">
      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll">
        <div className="flex flex-wrap">
          {creations.map((item, index) => (
            <div
              key={index}
              className="relative group inline-block p-3 w-full sm:w-1/2 lg:w-1/3"
            >
              <img
                src={item.content}
                alt="creation"
                className="w-full h-80 object-cover rounded-lg"
              />

              <div
                className="absolute inset-3 flex gap-2 items-end justify-end 
                group-hover:justify-between p-3 group-hover:bg-gradient-to-b from-transparent to-black/80 
                text-white rounded-lg"
              >
                <p className="text-sm hidden group-hover:block">
                  {item.prompt}
                </p>

                <div className="flex gap-1 items-center">
                  <p>{item.likes?.length || 0}</p>
                  <Heart
                    className={`min-w-5 h-5 hover:scale-110 cursor-pointer transition
                      ${
                        item.likes?.includes(user.id)
                          ? 'fill-red-500 text-red-600'
                          : 'text-white'
                      }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Community
