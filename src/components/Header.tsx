import { Printer } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-white print:hidden">
            <div className="app-container flex items-center justify-between py-4">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-500 w-10 h-10 rounded-t-xl rounded-br-xl
                            flex items-center justify-center text-white text-2xl font-bold"
                    >
                        C
                    </div>
                    <p className="text-2xl font-bold">CotizaMX</p>
                </div>
                <button
                    type="button"
                    className="flex items-center gap-2 p-2 border border-blue-400 rounded-xl
                        cursor-pointer hover:bg-blue-50 active:bg-blue-100 transition-colors"
                    aria-label="Imprimir"
                >
                    <Printer />
                    <span className="hidden md:block">Imprimir</span>
                </button>
            </div>
        </header>
    )
}


