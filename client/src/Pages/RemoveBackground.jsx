import { Eraser, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const RemoveBackground = () => {
  const [image, setImage] = useState(null)

  const onSubmitHandler = (e) => {
    e.preventDefault()

    if (!image) return

    console.log('Selected image:', image)
    // API call will go here later
  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* LEFT COLUMN */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#FF4938]" />
          <h1 className="text-xl font-semibold">Background Removal</h1>
        </div>

        <p className="mt-6 text-sm font-medium">Upload Image</p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full p-2 px-3 mt-2 text-sm rounded-md border border-gray-300 outline-none text-gray-600"
          required
        />

        <p className="text-xs text-gray-500 font-light mt-1">
          Supports JPG, PNG, and other image formats
        </p>

        <button
          type="submit"
          className="w-full mt-6 flex items-center justify-center gap-2
          bg-gradient-to-r from-[#F6AB41] to-[#FF4938]
          text-white px-4 py-2 rounded-lg text-sm"
        >
          <Eraser className="w-5" />
          Remove Background
        </button>
      </form>

      {/* RIGHT COLUMN */}
      <div className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200 max-h-96 flex items-center justify-center">
        {image ? (
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
            className="max-h-80 rounded-md"
          />
        ) : (
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400 text-center">
            <Eraser className="w-9 h-9 text-[#FF4938]" />
            <h1 className="text-sm font-medium">Processed Image</h1>
            <p>Upload an image and click “Remove Background” to get started</p>
          </div>
        )}
      </div>

    </div>
  )
}

export default RemoveBackground
