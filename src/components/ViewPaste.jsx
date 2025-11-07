import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const ViewPaste = () => {
    const { id } = useParams()
    const allPaste = useSelector((state) => state.paste.pastes)
    const paste = allPaste.find((p) => p._id === id)

    if (!paste) {
        return (
            <div className="max-w-5xl mx-auto p-6 text-center text-gray-500">
                Paste not found.
            </div>
        )
    }

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center">
                <input
                    type="text"
                    value={paste.title}
                    disabled
                    className="flex-1 p-3 rounded-xl border border-gray-300 bg-gray-100 text-gray-800 cursor-not-allowed"
                />
            </div>

            <div className="mt-6">
                <textarea
                    value={paste.content}
                    rows={20}
                    disabled
                    className="w-full p-4 rounded-xl border border-gray-300 bg-gray-100 text-gray-800 cursor-not-allowed resize-none"
                />
            </div>
        </div>
    )
}

export default ViewPaste
