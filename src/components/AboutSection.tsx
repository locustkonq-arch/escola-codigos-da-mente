import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, HeartHandshake, Mic } from 'lucide-react';

interface PillarItem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const PILLARS: PillarItem[] = [
    {
        icon: <BookOpen className="w-6 h-6 text-cdm-ice" aria-hidden="true" />,
        title: 'Profundidade Bíblica',
        description: 'Interpretação fiel das Escrituras para construir mensagens sólidas, claras e transformadoras.',

    },
    {
        icon: <Mic className="w-6 h-6 text-cdm-ice" aria-hidden="true" />,
        title: 'Oratória e comunicação',
        description: 'Técnica prática de voz, postura, clareza e conexão real com quem ouve no púlpito ou online.',
    },
    {
        icon: <HeartHandshake className="w-6 h-6 text-cdm-ice" aria-hidden="true" />,
        title: 'Propósito e impacto',
        description: 'Forjar pregadores comprometidos em levar a mensagem de Deus com excelência, verdade e sensibilidade,"Habilidade sem responsabilidade não gera profeta, gera pilantra." ',
    },
];

export const AboutSection: React.FC = () => {
    return (
        <section
            id="escola"
            className="py-24 px-4 sm:px-6 border-t border-cdm-ice/10 bg-cdm-dark"
        >
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Coluna ESquerda: História e propósito */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cdm-accent mb-4">
                        A Escola
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight text-cdm-light mb-6">
                        Forjando  pregadores com excelência e propósito
                    </h2>
                    <p className="text-base sm:text-lg text-cdm-ice leading-relaxed mb-6">
                        A <strong className="text-cdm-light">Escola Códigos da Mente</strong> nasceu para
                        capacitar homens e mulheres que desejam comunicar a Palavra de Deus com clareza,
                        profundidade e autoridade.
                    </p>

                    <p className="text-sm sm:text-base text-cdm-ice/80 leading-relaxed">
                        Unimos fundamentos sólidos de estudo bíblico, estruturação de sermões e técnicas
                        modernas de comunicação para que cada mensagem alcance corações e gere transformação
                        verdadeira.
                    </p>
                </motion.div>

                {/* Coluna Direita: 3 Pilares em Cards */}
                <div className="flex flex-col gap-5">
                    {PILLARS.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
                            className="flex items-start gap-4 p-6 rounded-2xl bg-cdm-navy/40 border border-cdm-accent/25 hover:border-cdm-accent/60 transition-colors duration-300"
                        >
                            <div className="shrink-0 w-12 h-12 rounded-xl bg-cdm-accent/20 border border-cdm-accent/40 flex items-center justify-center">
                                {pillar.icon}
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-cdm-light mb-1">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-cdm-ice/80 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
