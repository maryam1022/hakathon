import React, { useState } from 'react'
import Markdown from 'react-markdown'

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false)

  if (!item) return null

  const isImage = item.type?.toLowerCase() === 'image'

  return (
    <div
      className="p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer"
      onClick={() => setExpanded(prev => !prev)}
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2 className="font-medium">{item.prompt}</h2>
          <p className="text-gray-500">
            {item.type} •{' '}
            {item.created_at
              ? new Date(item.created_at).toLocaleDateString()
              : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setExpanded(prev => !prev)
          }}
          className="bg-[#EFF6FF] border border-[#BFDBFD] text-[#1E40AF] px-4 py-1 rounded-full capitalize"
        >
          {expanded ? 'Hide' : 'View'}
        </button>
      </div>

      {expanded && (
        <div className="mt-3">
          {isImage ? (
            <img
              src={item.content}
              alt="Generated"
              className="w-full max-w-md rounded-md"
            />
          ) : (
            <div className="max-h-60 overflow-y-auto text-slate-700">
              <Markdown>{item.content}</Markdown>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CreationItem
