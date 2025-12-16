
"use client";

import { useEffect, useState } from "react";
import { Shield, ArrowRight } from "lucide-react";
import { nanoid } from "nanoid";
import { useMutation } from "@tanstack/react-query";
import { client } from "@/lib/client";
import { useRouter } from "next/navigation";

export default function Home() {
  const [username, setUsername] = useState("John");
  const STORAGE_KEY = "username";
  const router = useRouter();

  const ANIMALS = ["wolf", "cat", "dog", "mouse", "rabbit", "fox", "bear", "deer", "owl", "eagle"];

  const generateUsername = () => {
    const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    return `anonymous-${word}-${nanoid(5)}`;
  };

  useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUsername(stored);
        return;
      }
      else {
        const generatedUsername = generateUsername();
        setUsername(generatedUsername);
        localStorage.setItem(STORAGE_KEY, generatedUsername);
      }
    }

    main();
  }, []);

  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const res = await client.rooms.create.post()
      if (res.status === 200) {
        router.push(`/room/${res.data?.roomId}`)
      }
    }
  })
  return (
    <main className="min-h-screen w-full bg-[#0a0a0a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Glass Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          {/* Decorative background blur */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col items-center mb-10">
              <div className="h-20 w-20 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 mb-6 ring-1 ring-white/20">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-center text-white mb-2 tracking-tight">Secure Chat</h1>
              <p className="text-gray-400 text-center text-lg">A private real-time self-destructing chat application</p>
            </div>

            {/* Identity Display */}
            <div className={`mb-8 overflow-hidden transition-all duration-300 ease-in-out ${username ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-4 rounded-xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border border-violet-500/20 flex items-center justify-between group">
                <div>
                  <p className="text-xs text-violet-300 font-semibold uppercase tracking-wider mb-0.5">Your Identity</p>
                  <p className="text-white font-mono text-lg font-bold truncate tracking-tight">@{username}</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              </div>
            </div>

            <button onClick={() => createRoom()} className="w-full group bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/20">
              <span className="text-lg">Create Secure Room</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
