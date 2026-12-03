"use client";

import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    FolderTree,
    GraduationCap,
    Heart,
    Layers,
} from "lucide-react";
import { VestibularGuideModal } from "@/components/VestibularGuideModal";
import Header from "@/components/Header";

export default function Home() {

    const IconGitHub = (
        <svg
            className="humbleicons hi-brand-github"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
        >
            <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8.5 21c2-2-.5-6 3.5-6m0 0c-3 0-7-1-7-5 0-1.445.116-2.89.963-4V3L9 4.283C9.821 4.101 10.81 4 12 4s2.178.1 3 .283L18 3v2.952c.88 1.116 1 2.582 1 4.048 0 4-4 5-7 5Zm0 0c4 0 1.5 4 3.5 6M3 15c3 0 1.5 4 6 3"
            />
        </svg>
    );
    return (
        <main className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
            <Header />

            <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 sm:py-24">
                <div className="max-w-3xl">
                    <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
                        Sobre o Projeto
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        O Gabarita UECE nasce com o propósito de democratizar o acesso a materiais de estudo com curadoria de alto nível,
                        além de oferecer ferramentas inteligentes voltadas estritamente para o perfil de cobrança da banca examinadora da UECE (CEV/UECE).
                    </p>

                    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                        Unimos o interesse por tecnologia à vontade de ajudar outros estudantes, reunindo questões de provas anteriores em um só lugar, com organização clara e acesso gratuito, para que cada pessoa possa estudar no seu ritmo.
                    </p>

                    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                        Este é um projeto educacional em constante evolução, construído com cuidado e aberto a sugestões. Se você encontrou um erro ou tem uma ideia de melhoria, sua contribuição é muito bem-vinda.
                    </p>

                    <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
                        Nossa Equipe
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        O Gabarita UECE foi idealizado e desenvolvido por Beatriz Duarte e Kaynan Freitas, estudantes da Universidade Estadual do Ceará que conhecem de perto a rotina de quem se prepara para o vestibular.
                    </p>

                    <h2 className="mt-12 text-xl font-black tracking-tight sm:text-3xl mb-6">Contato</h2>
                    <div className="mt-4 flex flex-wrap gap-12 text-lg">
                        <a href="https://github.com/kaynanxd" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 hover:underline flex gap-2">
                            {IconGitHub}
                            Kaynan Freitas
                        </a>
                        <a href="https://github.com/anbeatrizduarte" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 hover:underline flex gap-2">
                            {IconGitHub}
                            Beatriz Duarte
                        </a>
                    </div>

                </div>

            </section>
            {/* 
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="inline-flex items-center gap-2">
            <Layers size={16} /> Projeto educacional gratuito
          </span>
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
            <Heart size={16} className="text-blue-600" /> Criado por{" "}
            <a
              href="https://github.com/kaynanxd"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-700 hover:underline"
            >
              Kaynan Freitas
            </a>{" "}
            e{" "}
            <a
              href="https://github.com/anbeatrizduarte"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-700 hover:underline"
            >
              Ana Beatriz
            </a>
          </span>
        </div>
      </footer> */}
        </main>
    );
}
