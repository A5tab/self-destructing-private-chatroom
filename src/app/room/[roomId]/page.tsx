'use client'

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

const Page = () => {
    const params = useParams();
    const roomId = params.roomId as string;
    const [copyStatus, setCopyStatus] = useState('Copy');
    const [remainingTime, setRemainingTime] = useState<number>(1000);
    const [isDestroyed, setIsDestroyed] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Array<{ id: number; text: string; sender: string }>>([]);


    useEffect(() => {
        const timer = setInterval(() => {
            setRemainingTime((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [remainingTime]);
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const copyLink = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        setCopyStatus("Copied!");
        setTimeout(() => setCopyStatus("Copy"), 2000);
    }

    const handleDestroy = () => {
        setIsDestroyed(true);
        console.log(`Room ${roomId} is being destroyed!`);
    };

    const handleSendMessage = () => {
        // TODO: User will implement the actual send logic
        if (message.trim()) {
            setMessages([...messages, { id: Date.now(), text: message, sender: 'You' }]);
            setMessage('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    if (isDestroyed) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-950 via-slate-950 to-black">
                <div className="text-center space-y-4 animate-pulse">
                    <div className="text-8xl mb-4">💥</div>
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 via-orange-500 to-red-600 bg-clip-text text-transparent">
                        Room Destroyed!
                    </h1>
                    <p className="text-xl text-gray-400 font-mono">{roomId}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-950 via-slate-950 to-blue-950">
            {/* Header Section */}
            <header className="backdrop-blur-xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-blue-900/40 border-b border-purple-500/30 shadow-lg shadow-purple-500/10">
                <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                            <span className="text-xs text-purple-300 uppercase tracking-wider font-mono font-semibold">
                                🔐 Room ID
                            </span>
                            <span className="text-lg font-mono font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                {roomId}
                            </span>
                        </div>
                        <button
                            onClick={copyLink}
                            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30 text-white"
                        >
                            {copyStatus === 'Copied!' ? '✓ Copied!' : '📋 Copy'}
                        </button>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-xs text-orange-300 uppercase tracking-wider font-mono font-semibold">
                                ⏱️ Self-Destruct
                            </span>
                            <span className={`text-2xl font-mono font-bold transition-all duration-300 ${remainingTime < 60 ? 'text-red-500 animate-pulse' : 'text-orange-400'
                                }`}>{formatTime(remainingTime)}
                            </span>
                        </div>
                        <button
                            onClick={handleDestroy}
                            className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 rounded-lg text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/40 text-white flex items-center gap-2"
                        >
                            <span className="text-xl">💣</span>
                            DESTROY NOW
                        </button>
                    </div>
                </div>
            </header>

            {/* Messages Section */}
            <main className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                {messages.length === 0 ? (
                    <div className="h-full flex items-center justify-center">
                        <div className="text-center space-y-3">
                            <div className="text-6xl mb-4 animate-bounce">💬</div>
                            <p className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                No messages yet
                            </p>
                            <p className="text-sm text-gray-400">Start the conversation...</p>
                        </div>
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <article
                            key={msg.id}
                            className="flex flex-col gap-2 animate-in slide-in-from-bottom duration-300"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <span className="text-xs font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-mono">
                                {msg.sender}
                            </span>
                            <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl px-5 py-3 max-w-2xl shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300">
                                <p className="text-gray-100 leading-relaxed">{msg.text}</p>
                            </div>
                        </article>
                    ))
                )}
            </main>

            {/* Input Section */}
            <footer className="backdrop-blur-xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-blue-900/40 border-t border-purple-500/30 shadow-lg shadow-purple-500/10">
                <div className="px-6 py-4">
                    <div className="flex items-center gap-3 bg-slate-900/50 rounded-2xl px-5 py-3 border border-purple-500/30 focus-within:border-purple-400/50 transition-all duration-300 shadow-inner">
                        <span className="text-purple-400 font-mono text-xl font-bold">&gt;</span>
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyUp={handleKeyPress}
                            placeholder="Type your message..."
                            className="flex-1 bg-transparent border-none outline-none text-gray-100 placeholder-gray-500 text-base"
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!message.trim()}
                            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:from-gray-700 disabled:to-gray-600 disabled:cursor-not-allowed rounded-xl font-bold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 text-white uppercase tracking-wider"
                        >
                            Send 🚀
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Page;