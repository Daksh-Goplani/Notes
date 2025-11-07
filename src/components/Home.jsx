import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/PasteSlice'

const Home = () => {
    const [title, setTitle] = useState('')
    const [value, setValue] = useState('')
    const [searchParams, setSearchParams] = useSearchParams()
    const pasteId = searchParams.get("pasteId")
    const dispatch = useDispatch()
    const allPaste = useSelector((state) => state.paste.pastes)
    const navigate = useNavigate()

    const createPaste = () => {
        const paste = {
            title,
            content: value,
            _id: pasteId || Date.now().toString(30),
            createdAt: new Date().toISOString()
        }

        if (pasteId) {
            dispatch(updateToPastes(paste))
            navigate('/pastes')

        } else {
            dispatch(addToPastes(paste))
        }

        setTitle('')
        setValue('')
        setSearchParams({})
    }

    useEffect(() => {
        if (pasteId) {
            const paste = allPaste.find((p) => p._id === pasteId)
            if (paste) {
                setTitle(paste.title)
                setValue(paste.content)
            }
        }
    }, [pasteId, allPaste])

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center">
                <input
                    className="flex-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none text-gray-800"
                    type="text"
                    placeholder="Enter Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    onClick={createPaste}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
                >
                    {pasteId ? "Update My Paste" : "Create My Paste"}
                </button>
            </div>

            <div className="mt-6">
                <textarea
                    value={value}
                    placeholder="Enter Content Here"
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                    className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none text-gray-800 resize-none"
                />
            </div>
        </div>
    )
}

export default Home
