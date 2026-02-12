import { Hash, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const BlogTitle = () => {
  const BlogCatagories = [
    'General',
    'Technology',
    'Business',
    'Health',
    'Lifestyle',
    'Education',
    'Travel',
    'Food',
  ]

  const [selectedCategory, setSelectedCategory] = useState('General')
  const [input, setInput] = useState('')

  const onSubmitHandler = (e) => {
    e.preventDefault()
  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* LEFT COLUMN */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#8E37EB]" />
          <h1 className="text-xl font-semibold">AI Title Generator</h1>
        </div>

        <p className="mt-6 text-sm font-medium">Keyword</p>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="The future of artificial intelligence..."
          className="w-full p-2 px-3 mt-2 text-sm rounded-md border border-gray-300 outline-none"
          required
        />

        <p className="mt-4 text-sm font-medium">Category</p>
        <div className="flex gap-2 mt-2 flex-wrap">
          {BlogCatagories.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedCategory(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer
                ${
                  selectedCategory === item
                    ? 'bg-purple-50 text-purple-700 border-purple-200'
                    : 'text-gray-500 border-gray-300'
                }`}
            >
              {item}
            </span>
          ))}
        </div>

        <button
          type="submit"
          className="w-full mt-6 flex items-center justify-center gap-2
          bg-gradient-to-r from-[#C341F6] to-[#8E37EB]
          text-white px-4 py-2 rounded-lg text-sm"
        >
          <Hash className="w-5" />
          Generate Title
        </button>
      </form>

      {/* RIGHT COLUMN */}
      <div className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200 max-h-96 flex items-center justify-center">
        <div className="text-sm flex flex-col items-center gap-5 text-gray-400 text-center">
          <Hash className="w-9 h-9" />
          <h1 className="text-sm font-medium">Generated Title</h1>
          <p>Enter a keyword and click “Generate Title” to get started</p>
        </div>
      </div>

    </div>
  )
}

export default BlogTitle
