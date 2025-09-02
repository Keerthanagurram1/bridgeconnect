import React from 'react'

const Chat = () => {
    return (
        <div>
            <div className="flex items-start justify-center h-screen bg-black-100 ">
                <div className="w-full max-w-md h-[450px] bg-black border rounded shadow-md flex flex-col justify-between">

                    {/* Chat messages area */}
                    <div className="chat chat-start m-[10px]">
                        <div className="chat-image avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS chat bubble component"
                                    src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
                                />
                            </div>
                        </div>
                        <div className="chat-header">
                            Obi-Wan Kenobi
                            <time className="text-xs opacity-50">12:45</time>
                        </div>
                        <div className="chat-bubble">You were the Chosen One!</div>
                        <div className="chat-footer opacity-50">Delivered</div>
                    </div>
                    <div className="chat chat-end">
                        <div className="chat-image avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS chat bubble component"
                                    src="https://img.daisyui.com/images/profile/demo/anakeen@192.webp"
                                />
                            </div>
                        </div>
                        <div className="chat-header">
                            Anakin
                            <time className="text-xs opacity-50">12:46</time>
                        </div>
                        <div className="chat-bubble">I hate you!</div>
                        <div className="chat-footer opacity-50">Seen at 12:46</div>
                    </div>

                    {/* Bottom input bar */}
                    <div className="border-t p-3 flex gap-2 items-center">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none"
                        />
                        <button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 text-sm">
                            Send
                        </button>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Chat
