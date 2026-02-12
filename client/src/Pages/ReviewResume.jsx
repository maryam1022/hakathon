import { FileText, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const ReviewResume = () => {
  const [resume, setResume] = useState(null)

  const onSubmitHandler = (e) => {
    e.preventDefault()

    if (!resume) return

    console.log('Uploaded resume:', resume)
    // Resume analysis API will go here
  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* LEFT COLUMN */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#00DA83]" />
          <h1 className="text-xl font-semibold">Resume Review</h1>
        </div>

        {/* FILE INPUT */}
        <p className="mt-6 text-sm font-medium">Upload Resume</p>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setResume(e.target.files[0])}
          className="w-full p-2 px-3 mt-2 text-sm rounded-md border border-gray-300 outline-none text-gray-600"
          required
        />

        <p className="mt-2 text-xs text-gray-500">
          Supports PDF resumes only.
        </p>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full mt-6 flex items-center justify-center gap-2
          bg-gradient-to-r from-[#00DA83] to-[#009BB3]
          text-white px-4 py-2 rounded-lg text-sm"
        >
          <FileText className="w-5" />
          Review Resume
        </button>
      </form>

      {/* RIGHT COLUMN */}
      <div className="w-full lg:w-1/2 p-4 bg-white rounded-lg border border-gray-200 max-h-[600px] flex items-center justify-center">
        <div className="text-sm flex flex-col items-center gap-5 text-gray-400 text-center">
          <FileText className="w-9 h-9 text-[#00DA83]" />
          <h1 className="text-sm font-medium">Analysis Results</h1>
          <p>Upload a resume and click “Review Resume” to get started</p>
        </div>
      </div>

    </div>
  )
}

export default ReviewResume
