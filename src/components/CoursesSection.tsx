import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';

interface CourseItem {
  title: string;
  level: string;
  duration: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

const COURSES: CourseItem[] = [
  {
    title: 'Fundamentos da Pregação',
    level: 'Iniciante',
    duration: '6 semanas',
    description:
      'Para quem está começando e quer vencer a insegurança, estruturar sermões com clareza e falar com firmeza.',
    highlights: [
      'Estrutura completa de um sermão',
      'Como vencer o medo do púlpito',
      'Leitura e estudo bíblico aplicado',
    ],
  },
  {
    title: 'Formação Códigos da Mente',
    level: 'Completo',
    duration: '12 semanas',
    description:
      'Nossa formação principal para forjar pregadores com profundidade bíblica, oratória marcante e propósito.',
    highlights: [
      'Hermenêutica e exegese prática',
      'Oratória, voz e presença de palco',
      'Mentorias e análise de pregações',
    ],
    featured: true,
  },
  {
    title: 'Comunicação Digital e Púlpito',
    level: 'Intermediário',
    duration: '8 semanas',
    description:
      'Aprenda a adaptar sua mensagem tanto para a igreja local quanto para vídeos, podcasts e redes sociais.',
    highlights: [
      'Storytelling bíblico envolvente',
      'Comunicação clara diante das câmeras',
      'Retenção de atenção sem perder a essência',
    ],
  },
];

export const CoursesSection: React.FC = () => {
  return (
    <section
      id="cursos"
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
            Nossos Cursos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight text-cdm-light mb-4">
            Escolha a sua trilha de formação
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-cdm-ice/80 leading-relaxed">
            Programas práticos desenhados para desenvolver sua comunicação, profundidade bíblica e
            autoridade na entrega da mensagem.
          </p>
        </motion.div>

        {/* Grid de 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course, index) => (
            <motion.article
              key={course.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                course.featured
                  ? 'bg-cdm-navy/60 border-cdm-accent shadow-[0_0_30px_rgba(74,127,167,0.2)]'
                  : 'bg-cdm-navy/30 border-cdm-ice/15 hover:border-cdm-accent/60'
              }`}
            >
              {course.featured && (
                <span className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-cdm-accent text-cdm-light text-[11px] font-bold tracking-widest uppercase">
                  Mais procurado
                </span>
              )}

              <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase text-cdm-ice/70 mb-4">
                <span>{course.level}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cdm-accent" aria-hidden="true" />
                  {course.duration}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-cdm-light mb-3">{course.title}</h3>

              <p className="text-sm text-cdm-ice/80 leading-relaxed mb-6">
                {course.description}
              </p>

              <ul className="flex flex-col gap-3 mb-8">
                {course.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-cdm-ice">
                    <CheckCircle2
                      className="w-4 h-4 text-cdm-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className={`mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                  course.featured
                    ? 'bg-cdm-accent hover:bg-cdm-navy text-cdm-light shadow-[0_0_20px_rgba(74,127,167,0.4)]'
                    : 'border border-cdm-accent/70 bg-cdm-dark/60 hover:bg-cdm-accent/20 text-cdm-light'
                }`}
              >
                <span>Quero saber mais</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};