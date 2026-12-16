import React from 'react';
import { motion } from 'framer-motion';

interface StepItem {
  number: string;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Fundamento',
    description:
      'Você aprende a ler, interpretar e extrair a mensagem central do texto bíblico com fidelidade.',
  },
  {
    number: '02',
    title: 'Estrutura',
    description:
      'Organiza suas ideias em começo, meio e fim claros para que qualquer ouvinte acompanhe com facilidade.',
  },
  {
    number: '03',
    title: 'Entrega',
    description:
      'Desenvolve voz, postura, ritmo e naturalidade para comunicar com autoridade sem perder quem você é.',
  },
  {
    number: '04',
    title: 'Prática e Mentoria',
    description:
      'Aplica tudo em exercícios reais com feedback construtivo para evoluir a cada nova ministração.',
  },
];

export const MethodologySection: React.FC = () => {
  return (
    <section
      id="metodologia"
      className="py-24 px-4 sm:px-6 border-t border-cdm-ice/10 bg-cdm-dark"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Cabeçalho da Seção */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-[700px] mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cdm-accent mb-4">
            Como Funciona
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight text-cdm-light mb-4">
            O método Códigos da Mente
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-cdm-ice/80 leading-relaxed">
            Um caminho claro em 4 etapas para transformar estudo profundo em mensagens que tocam
            vidas.
          </p>
        </motion.div>

        {/* Linha do Tempo em 4 Etapas */}
        <div className="relative">
          {/* Linha conectora horizontal visível apenas no desktop */}
          <div
            className="hidden lg:block absolute top-8 left-12 right-12 h-[2px] bg-gradient-to-r from-cdm-accent/20 via-cdm-accent/60 to-cdm-accent/20"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
                className="relative flex flex-col items-center text-center p-6 rounded-3xl bg-cdm-navy/25 border border-cdm-ice/10 hover:border-cdm-accent/50 transition-colors duration-300"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-cdm-dark border-2 border-cdm-accent flex items-center justify-center text-lg font-black tracking-widest text-cdm-light shadow-[0_0_20px_rgba(74,127,167,0.35)] mb-6">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold text-cdm-light mb-3">{step.title}</h3>

                <p className="text-sm text-cdm-ice/80 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};