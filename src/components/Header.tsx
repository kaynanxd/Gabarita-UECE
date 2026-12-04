"use client"

import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Header() {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
                        <GraduationCap size={22} />
                    </span>
                    <div>
                        <p className="font-extrabold tracking-tight">Gabarita UECE</p>
                    </div>
                </div>

                <nav className="flex gap-6 ">
                    <Link href="/" className="hover:text-blue-600">Início</Link>
                    <Link href="/praticar" className="hover:text-blue-600">Praticar</Link>
                    <Link href="/acervo" className="hover:text-blue-600">Acervo</Link>
                    <Link href="/sobre" className="hover:text-blue-600">Sobre</Link>
                </nav>

            </div>
        </header>
    );
}