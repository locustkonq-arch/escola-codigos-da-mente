import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, MessageCircle, Send } from 'lucide-react';

// Troque pelos dados reais do seu cliente:
const WHATSAPP_NUMBER = '5500000000000'; // DDI + DDD + número (só dígitos)
const CONTACT_EMAIL = 'contato@codigosdamente.com.br';
const INSTAGRAM_HANDLE = '@codigosdamente';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Cursos');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = `Olá! Meu nome é ${name}. Tenho interesse em: ${interest}. ${message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      className="py-24 px-4 sm:px-6 border-t border-cdm-ice/10 bg-cdm-navy/20"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Coluna Esquerda: Chamada e Canais */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cdm-accent mb-4">
            Contato
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight tracking-tight text-cdm-light mb-6">
            Dê o próximo passo no seu chamado
          </h2>

          <p className="text-base sm:text-lg text-cdm-ice/80 leading-relaxed mb-8">
            Tem dúvidas sobre os cursos, ebooks ou próximas turmas? Fale direto com a equipe da{' '}
            <strong className="text-cdm-light">Escola Códigos da Mente</strong>.
          </p>

          <div className="flex flex-col gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-cdm-dark/80 border border-cdm-ice/15 hover:border-cdm-accent/60 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-cdm-accent/20 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-cdm-ice" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-cdm-accent">
                  WhatsApp
                </p>
                <p className="text-sm text-cdm-light">Atendimento direto com a equipe</p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-cdm-dark/80 border border-cdm-ice/15 hover:border-cdm-accent/60 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-cdm-accent/20 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-cdm-ice" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-cdm-accent">
                  E-mail
                </p>
                <p className="text-sm text-cdm-light">{CONTACT_EMAIL}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-cdm-dark/80 border border-cdm-ice/15">
              <span className="w-11 h-11 rounded-xl bg-cdm-accent/20 flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-cdm-ice" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-cdm-accent">
                  Instagram
                </p>
                <p className="text-sm text-cdm-light">{INSTAGRAM_HANDLE}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Coluna Direita: Formulário Controlado → WhatsApp */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="p-6 sm:p-8 rounded-3xl bg-cdm-dark/90 border border-cdm-ice/15 flex flex-col gap-5"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold tracking-widest uppercase text-cdm-ice mb-2"
            >
              Seu nome
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Como podemos te chamar?"
              className="w-full px-4 py-3 rounded-xl bg-cdm-navy/40 border border-cdm-ice/20 text-cdm-light placeholder:text-cdm-ice/40 focus:outline-none focus:border-cdm-accent transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-interest"
              className="block text-xs font-bold tracking-widest uppercase text-cdm-ice mb-2"
            >
              Assunto
            </label>
            <select
              id="contact-interest"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-cdm-dark border border-cdm-ice/20 text-cdm-light focus:outline-none focus:border-cdm-accent transition-colors"
            >
              <option value="Cursos">Quero conhecer os cursos</option>
              <option value="Ebooks">Quero acessar os ebooks</option>
              <option value="Mentoria / Dúvidas">Mentoria ou outras dúvidas</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold tracking-widest uppercase text-cdm-ice mb-2"
            >
              Mensagem
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Conte brevemente o que você busca na Escola Códigos da Mente..."
              className="w-full px-4 py-3 rounded-xl bg-cdm-navy/40 border border-cdm-ice/20 text-cdm-light placeholder:text-cdm-ice/40 focus:outline-none focus:border-cdm-accent transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cdm-accent hover:bg-cdm-navy text-cdm-light text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(74,127,167,0.45)] hover:shadow-[0_0_30px_rgba(74,127,167,0.7)] transition-all duration-300 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Enviar pelo WhatsApp</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
};