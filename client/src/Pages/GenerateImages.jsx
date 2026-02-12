import { Image, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const GenerateImages = () => {
  const ImageStyle = [
    'Realistic',
    'Ghibli style',
    'Anime style',
    'Cartoon style',
    'Fantasy style',
    '3D style',
    'Portrait style',
  ]

  const [selectedStyle, setSelectedStyle] = useState('Realistic')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)

  const onSubmitHandler = (e) => {
    e.preventDefault()

    console.log({
      prompt: input,
      style: selectedStyle,
      publish,
    })
  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* LEFT COLUMN */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#00AD25]" />
          <h1 className="text-xl font-semibold">Describe Your Image</h1>
        </div>

        {/* PROMPT */}
        <p className="mt-6 text-sm font-medium">Keyword</p>
        <textarea
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe what you want to see in the image"
          className="w-full p-2 px-3 mt-2 text-sm rounded-md border border-gray-300 outline-none"
          required
        />

        {/* STYLE */}
        <p className="mt-4 text-sm font-medium">Style</p>
        <div className="flex gap-2 mt-2 flex-wrap">
          {ImageStyle.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedStyle(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer transition
                ${
                  selectedStyle === item
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'text-gray-500 border-gray-300'
                }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* PUBLISH TOGGLE */}
        <div className="my-6 flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={publish}
              onChange={() => setPublish(!publish)}
            />
            <div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition-colors"></div>
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>
          </label>
          <span className="text-sm text-gray-600">Publish Image</span>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full mt-6 flex items-center justify-center gap-2
          bg-gradient-to-r from-[#00AD25] to-[#04FF50]
          text-white px-4 py-2 rounded-lg text-sm"
        >
          <Image className="w-5" />
          Generate Image
        </button>
      </form>

      {/* RIGHT COLUMN */}
      <div className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200 max-h-96 flex items-center justify-center">
        <div className="text-sm flex flex-col items-center gap-5 text-gray-400 text-center">
          <Image className="w-9 h-9 text-[#00AD25]" />
          <h1 className="text-sm font-medium">Generated Image</h1>
          <p>Enter a prompt and click “Generate Image” to get started</p>
        </div>
      </div>

    </div>
  )
}

export default GenerateImages
