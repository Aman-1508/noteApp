import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  // Add Note
  function submitHandler(e) {

    e.preventDefault()

    if (title.trim() === '' || details.trim() === '') return

    const newTask = {
      title,
      details
    }

    setTask([...task, newTask])

    setTitle('')
    setDetails('')
  }

  // Delete Note
  function deleteNote(idx) {

    const filteredTask = task.filter((_, index) => index !== idx)

    setTask(filteredTask)
  }

  return (

    <div className='min-h-screen bg-black text-white flex flex-col lg:flex-row'>

      {/* Left Side Form */}
      <div className='w-full lg:w-1/2 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-zinc-800'>

        <h1 className='text-3xl md:text-5xl font-bold mb-8'>
          Notes App
        </h1>

        <form
          className='flex flex-col gap-5'
          onSubmit={submitHandler}
        >

          <input
            className='px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 outline-none focus:border-white text-sm md:text-base'
            type="text"
            placeholder='Enter Note Heading'
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
            }}
          />

          <textarea
            className='px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 outline-none focus:border-white h-40 resize-none text-sm md:text-base'
            placeholder='Enter your details'
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
            }}
          ></textarea>

          <button
            className='bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition duration-300'
          >
            Add Note
          </button>

        </form>

      </div>

      {/* Right Side Notes */}
      <div className='w-full lg:w-1/2 p-6 md:p-10'>

        <h2 className='text-3xl md:text-4xl font-bold mb-8'>
          Recent Notes
        </h2>

        <div className='h-[70vh] overflow-y-auto border border-dashed border-zinc-700 rounded-2xl bg-zinc-900 p-4 md:p-6'>

          {
            task.length > 0 ? (

              <div className='flex flex-col gap-5'>

                {
                  task.map((elem, idx) => {

                    return (

                      <div
                        key={idx}
                        className='bg-black border border-zinc-800 rounded-2xl p-5 hover:border-zinc-500 transition duration-300 shadow-lg break-words'
                      >

                        <h3 className='text-xl md:text-2xl font-semibold text-white mb-3 break-words'>
                          {elem.title}
                        </h3>

                        <p className='text-zinc-400 text-sm md:text-base leading-relaxed mb-5 break-words'>
                          {elem.details}
                        </p>

                        <button
                          className='bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-xl text-sm font-medium'
                          onClick={() => {
                            deleteNote(idx)
                          }}
                        >
                          Delete Note
                        </button>

                      </div>

                    )
                  })
                }

              </div>

            ) : (

              <div className='h-full flex items-center justify-center'>

                <p className='text-zinc-500 text-lg md:text-2xl text-center'>
                  No Notes Yet...
                </p>

              </div>

            )
          }

        </div>

      </div>

    </div>
  )
}

export default App