// app/page.tsx
import { Home, RefreshCw, Clock, Search, QrCode, Send, Shuffle, DollarSign } from "lucide-react";
import { FiMaximize } from "react-icons/fi";
import Image from "next/image";

export default function Wallet() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col p-4">
            {/* Header */}
            <div className="flex justify-between         items-center mb-10">
                <div className="flex items-center gap-4">
                    <div>
                        <Image className="rounded-full" src="/logo.jpg" height={20} width={40} alt="logo" />
                    </div>
                    <div>
                        <h2 className="text-s ">  @fbr_exe        </h2>
                        <h2 className="text-xl font-semibold">  $Hate☁️ </h2>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2  rounded hover:bg-gray-300">
                        <Search className="text-xl" />
                    </button>
                    <button className="p-2  rounded hover:bg-gray-300">
                        <FiMaximize className="text-xl" />
                    </button>
                </div>

            </div>

            {/* Token + Price */}
            <div className="text-center mb-6">
                <p className="text-4xl font-bold mt-2">$0.000001</p>
                <p className="text-red-500 text-sm mt-1">
                    +$0.00000001 <span className="bg-red-800    rounded px-1">-0.00%</span>
                </p>

            </div>
            {/* Actions */}
            <div className="grid grid-cols-4 gap-3 mb-6">
                <ActionButton icon={<QrCode className="w-6 h-6" />} label="Receive" />
                <ActionButton icon={<Send className="w-6 h-6" />} label="Send" />
                <ActionButton icon={<Shuffle className="w-6 h-6" />} label="Swap" />
                <ActionButton icon={<DollarSign className="w-6 h-6" />} label="Buy" />
            </div>

            {/* Banner */}
            <div className="bg-zinc-900 flex items-center justify-between rounded-xl px-4 py-3 mb-6">
                <div className="flex items-center gap-2">
                    <img
                        src="/sol.png"
                        width={30}
                        height={30}
                        alt="SOL"
                        className="rounded-full"
                    />
                    <span className="text-white text-sm">Earn up to 9% APY by staking <br /> your SOL</span>
                </div>
                <button className="text-zinc-500">✕</button>
            </div>

            {/* Tokens */}
            <div className="mb-2 flex gap-4 text-zinc-400 font-semibold">
                <span className="text-white">Tokens</span>
                <span>Collectibles</span>
            </div>

            <div className="flex flex-col gap-3">
                {/* USDC */}
                <TokenRow
                    icon="/us.png"
                    name="USDC"
                    balance="< 0.00001 USDC"
                    value="<$0.01"
                    change="<$0.01"
                    negative
                />

                {/* Solana */}
                <TokenRow
                    icon="/sol.png"
                    name="Solana"
                    balance="0 SOL"
                    value="$0.00"
                    change="$0.00"
                />

            </div>


            {/* Bottom Nav */}
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-zinc-800">
                <NavButton icon={<Home className="w-6 h-6" />} active />
                <NavButton icon={<RefreshCw className="w-6 h-6" />} />
                <NavButton icon={<Clock className="w-6 h-6" />} />
                <NavButton icon={<Search className="w-6 h-6" />} />
            </div>
        </div>
    );
}

// Reusable Components
function ActionButton({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <button className="flex flex-col items-center bg-zinc-900 p-3 rounded-xl">
            <span className="text-purple-400">{icon}</span>
            <span className="text-sm mt-1">{label}</span>
        </button>
    );
}

function NavButton({ icon, active }: { icon: React.ReactNode; active?: boolean }) {
    return (
        <button className={`flex flex-col items-center ${active ? "text-purple-400" : "text-zinc-400"}`}>
            {icon}
        </button>
    );
}

function TokenRow({
    icon,
    name,
    balance,
    value,
    change,
    negative,
}: {
    icon: string;
    name: string;
    balance: string;
    value: string;
    change: string;
    negative?: boolean;
}) {
    return (
        <div className="bg-zinc-900 flex items-center justify-between p-4 rounded-xl">
            <div className="flex items-center gap-3">
                <img src={icon} width={30} height={30} alt={name} className="rounded-full" />
                <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-xs text-zinc-500">{balance}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-sm">{value}</p>
                <p className={`text-xs ${negative ? "text-red-500" : "text-zinc-500"}`}>{change}</p>
            </div>
        </div>
    );
}
