import React from 'react';
import { motion } from 'framer-motion';
import { BookText, Download, FileText } from 'lucide-react';

interface EbookItem {
  title: string;
  tag: string;
  pages: string;
  description: string;
  badge: string;
}

const EBOOKS: EbookItem[] = [
  {
    title: 'Guia Prático de Estruturação de Sermões',
    tag: 'Ebook Gratuito',
    pages: '48 páginas',
    description:
      'Passo a passo objetivo para sair da folha em branco e organizar mensagens claras, bíblicas e memoráveis.',
    badge: 'GRATUITO',
  },
  {
    title: 'Os 7 Códigos da Comunicação no Púlpito',
    tag: 'Material Exclusivo',
    pages: '92 páginas',
    description:
      'Os princípios essenciais de clareza, ritmo, presença e responsabilidade espiritual para quem prega.',
    badge: 'LANÇAMENTO',
  },
];

export const EbooksSection: React.FC = () => {
  return (
    <section
      id="ebooks"
      className="py-24 px-4 sm:px-6 border-t border-cdm-ice/10 bg-cdm-navy/20"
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
            Biblioteca Digital
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight text-cdm-light mb-4">
            Ebooks para aprofundar seu chamado
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-cdm-ice/80 leading-relaxed">
            Materiais diretos ao ponto para você estudar no seu ritmo e aplicar já na próxima
            ministração.
          </p>
        </motion.div>

        {/* Grid de Ebooks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EBOOKS.map((ebook, index) => (
            <motion.article
              key={ebook.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
              className="group flex flex-col sm:flex-row gap-6 p-6 sm:p-8 rounded-3xl bg-cdm-dark/80 border border-cdm-ice/15 hover:border-cdm-accent/60 transition-all duration-300"
            >
              {/* Capa Estilizada do Ebook (proporção 3:4) */}
              <div className="shrink-0 w-full sm:w-40 aspect-[3/4] rounded-2xl bg-gradient-to-br from-cdm-navy via-cdm-dark to-cdm-accent/40 border border-cdm-accent/40 p-5 flex flex-col justify-between relative overflow-hidden shadow-xl transition-transform duration-300 group-hover:scale-105">
                {/* Lombada sutil à esquerda */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-2 bg-cdm-accent/60"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between">
                  <BookText className="w-6 h-6 text-cdm-ice" aria-hidden="true" />
                  <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-cdm-accent/30 text-cdm-light">
                    {ebook.badge}
                  </span>
                </div>

                <div>
                  <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-cdm-ice/70 mb-1">
                    CDM • EBOOK
                  </span>
                  <p className="text-sm font-black uppercase leading-snug text-cdm-light">
                    {ebook.title}
                  </p>
                </div>
              </div>

              {/* Informações e Ação */}
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase text-cdm-accent mb-3">
                  <span>{ebook.tag}</span>
                  <span className="inline-flex items-center gap-1 text-cdm-ice/70">
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    {ebook.pages}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-cdm-light mb-3">
                  {ebook.title}
                </h3>

                <p className="text-sm text-cdm-ice/80 leading-relaxed mb-6">
                  {ebook.description}
                </p>

                <a
                  href="#contato"
                  className="mt-auto inline-flex items-center justify-center sm:self-start gap-2 px-6 py-3 rounded-full bg-cdm-accent hover:bg-cdm-navy text-cdm-light text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_18px_rgba(74,127,167,0.35)]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Acessar Ebook</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};