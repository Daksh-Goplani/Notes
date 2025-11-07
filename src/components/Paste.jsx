import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/PasteSlice'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { CiEdit, CiViewList } from "react-icons/ci"
import { FaRegCopy } from "react-icons/fa"
import { MdOutlineDelete } from "react-icons/md"

const Paste = () => {
    const pastes = useSelector((state) => state.paste.pastes)
    const dispatch = useDispatch()
    const [searchTerm, setSearchTerm] = useState('')

    const filteredData = pastes.filter((paste) =>
        paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleDelete = (pasteId) => {
        dispatch(removeFromPastes(pasteId))
    }

    return (
        <div className="max-w-5xl mx-auto p-6">
            <input
                type="search"
                placeholder="Search Here"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-[600px] p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none text-gray-800"
            />

            <div className="flex flex-col gap-6 mt-6">
                {filteredData.length > 0 ? (
                    filteredData.map((paste) => (
                        <div
                            key={paste?._id}
                            className="border border-gray-300 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                        >
                            <h2 className="text-lg font-semibold text-gray-800">{paste.title}</h2>
                            <p className="text-gray-700 mt-2 line-clamp-3 w-full">
                                {paste.content}
                            </p>

                            <div className="flex flex-wrap gap-3 mt-4">
                                <Link
                                    to={`/?pasteId=${paste?._id}`}
                                    className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                                >
                                    <CiEdit size={18} /> Edit
                                </Link>
                                <Link
                                    to={`${paste?._id}`}
                                    className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                                >
                                    <CiViewList size={18} /> View
                                </Link>
                                <button
                                    onClick={() => handleDelete(paste?._id)}
                                    className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition cursor-pointer"
                                >
                                    <MdOutlineDelete size={18} /> Delete
                                </button>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(paste?.content)
                                        toast.success("Copied To Clipboard")
                                    }}
                                    className="flex items-center gap-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition cursor-pointer"
                                >
                                    <FaRegCopy size={16} /> Copy
                                </button>
                            </div>

                            <div className="text-gray-500 text-sm mt-3">
                                {new Date(paste.createdAt).toLocaleString()}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 mt-4 text-center">No pastes found.</p>
                )}
            </div>
        </div>
    )
}

export default Paste
