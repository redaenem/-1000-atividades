import { useState } from 'react';
import { 
  CheckCircle2, 
  Download, 
  Printer, 
  Clock, 
  Layout, 
  Award, 
  MessageCircle, 
  ChevronDown, 
  ShieldCheck,
  Zap,
  Star,
  XCircle,
  ArrowRight,
  HelpCircle,
  Lock,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Sub-components ---

const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`mb-4 transition-all duration-300 rounded-2xl border ${isOpen ? 'border-brand-primary shadow-lg shadow-blue-50' : 'border-slate-100'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <div className="flex items-center gap-4">
          <HelpCircle className={`w-5 h-5 ${isOpen ? 'text-brand-primary' : 'text-slate-400'}`} />
          <span className={`font-semibold ${isOpen ? 'text-slate-900' : 'text-slate-700'}`}>{question}</span>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed pl-[3.25rem]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TestimonialCard = ({ name, role, text }: { name: string, role: string, text: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 flex flex-col gap-4">
    <div className="flex items-center gap-1 text-amber-400">
      <Star className="w-4 h-4 fill-current" />
      <Star className="w-4 h-4 fill-current" />
      <Star className="w-4 h-4 fill-current" />
      <Star className="w-4 h-4 fill-current" />
      <Star className="w-4 h-4 fill-current" />
    </div>
    <p className="text-gray-600 italic leading-relaxed">"{text}"</p>
    <div>
      <h4 className="font-bold text-gray-800">{name}</h4>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  </div>
);

const PainSolutionCard = ({ pain, solution }: { pain: string, solution: string }) => (
  <div className="group relative">
    <div className="absolute -inset-1 bg-gradient-to-r from-red-100 to-blue-100 rounded-3xl blur opacity-25 group-hover:opacity-100 transition duration-500"></div>
    <div className="relative bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full flex flex-col gap-6">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-red-500 font-bold uppercase text-xs tracking-widest">
          <XCircle className="w-4 h-4" /> Desafio
        </div>
        <p className="text-slate-800 font-semibold leading-relaxed">"{pain}"</p>
      </div>
      
      <div className="w-full h-px bg-slate-50"></div>
      
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-emerald-500 font-bold uppercase text-xs tracking-widest">
          <CheckCircle2 className="w-4 h-4" /> Solução Proposta
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">{solution}</p>
      </div>
    </div>
  </div>
);

const FbComment = ({ name, text, time, likes, avatarColor }: { name: string, text: string, time: string, likes: number, avatarColor: string }) => (
  <div className="flex gap-3 mb-6 last:mb-0">
    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm ${avatarColor}`}>
      {name[0]}
    </div>
    <div className="flex flex-col gap-1 w-full max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
      <div className="bg-[#f0f2f5] p-3 px-4 rounded-[1.25rem] relative">
        <h4 className="font-bold text-[13px] text-slate-900 hover:underline cursor-pointer">{name}</h4>
        <p className="text-[14px] text-slate-800 leading-snug">{text}</p>
        
        {likes > 0 && (
          <div className="absolute -bottom-2 -right-4 flex items-center gap-1 bg-white shadow-md border border-slate-100 rounded-full px-1.5 py-0.5 z-10 transition-transform group-hover:scale-110">
            <div className="w-4 h-4 bg-[#1877f2] rounded-full flex items-center justify-center">
               <span className="text-[8px] text-white">👍</span>
            </div>
            <span className="text-[11px] font-medium text-slate-500">{likes}</span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3 px-2 text-[12px] font-bold text-slate-500">
        <button className="hover:underline cursor-pointer">Curtir</button>
        <button className="hover:underline cursor-pointer">Responder</button>
        <span className="font-normal opacity-70 italic">{time}</span>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---

export default function App() {
  const today = new Date().toLocaleDateString('pt-BR');

  const scrollToOffer = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased text-slate-900 bg-[#fcfcfd]">
      {/* Top Banner */}
      <div className="bg-red-600 text-white text-center py-2.5 px-4 text-xs md:text-sm font-bold tracking-wide uppercase">
        Oferta exclusiva disponível só hoje — {today}
      </div>

      {/* Hero Section */}
      <header className="relative pt-16 pb-32 px-4 overflow-hidden bg-white">
        {/* Screenshot Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full pointer-events-none">
          <div className="absolute top-10 left-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
          <div className="absolute bottom-20 right-0 w-80 h-80 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-6xl font-black text-[#1e293b] leading-[1.15] mb-4">
              <span className="text-[#3b82f6] uppercase">+1000 Dinâmicas</span> <br />
              <span className="text-xl md:text-2xl text-slate-400 block mt-2">para professores de</span>
              PORTUGUÊS
            </h1>

            <div className="max-w-[315px] mx-auto my-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <div className="aspect-[9/16]">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/U_JUGkW1cNI"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            <div className="relative inline-block mb-10">
              {/* Button Shadow/Glow matching screenshot */}
              <div className="absolute -inset-4 bg-emerald-100 rounded-full blur-2xl opacity-60"></div>
              
              <button 
                onClick={scrollToOffer}
                className="relative bg-gradient-to-r from-[#22c55e] to-[#10b981] hover:from-[#16a34a] hover:to-[#059669] text-white font-black py-4 px-10 rounded-full text-base md:text-lg shadow-xl transition-all transform hover:scale-105 flex items-center gap-3 active:scale-95"
              >
                <span className="text-xl">👉</span>
                QUERO AS ATIVIDADES
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-12 px-4 -mt-16 mb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: 'Dinâmicas Prontas', value: '+1000', icon: Layout },
            { label: 'Páginas em PDF', value: '1400+', icon: Printer },
            { label: 'Formato Digital', value: 'Envio no e-mail', icon: Download },
            { label: 'Entrega Imediata', value: 'Sem esperas', icon: Zap },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-100/50 border border-slate-50 text-center"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-5 h-5 text-brand-primary" />
              </div>
              <div className="text-2xl font-black text-slate-900 leading-none">{stat.value}</div>
              <div className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dores e Soluções section */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight">
              Você também enfrenta esses desafios ao preparar suas aulas?
            </h2>
            <p className="text-slate-500">Sabemos como a rotina do professor pode ser exaustiva. Veja como podemos te ajudar:</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PainSolutionCard 
              pain="Passar horas procurando atividades na internet"
              solution="Tenha mais de 1000 atividades prontas em um único material organizado."
            />
            <PainSolutionCard 
              pain="Falta de criatividade para preparar novas aulas"
              solution="Tenha acesso a centenas de ideias educativas prontas para aplicar."
            />
            <PainSolutionCard 
              pain="Perder muito tempo criando atividades do zero"
              solution="Use atividades prontas para imprimir e aplicar imediatamente."
            />
            <PainSolutionCard 
              pain="Dificuldade para manter as crianças engajadas"
              solution="Atividades lúdicas que tornam o aprendizado mais divertido."
            />
          </div>
        </div>
      </section>

      {/* Benefits / Features */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-black text-slate-900 mb-4">
              Educação que Encanta
            </h2>
            <p className="text-slate-500">Recursos pensados para facilitar sua vida e engajar os pequenos.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
               <div className="w-20 h-20 bg-blue-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <Clock className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-black mb-4">Tempo para você</h3>
               <p className="text-slate-500 leading-relaxed px-4">
                 Reduza seu estresse semanal com atividades prontas que vão direto ao ponto pedagógico.
               </p>
            </div>
            <div className="text-center group">
               <div className="w-20 h-20 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-secondary group-hover:text-white transition-all duration-300">
                  <CheckCircle2 className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-black mb-4">Metodologia Lúdica</h3>
               <p className="text-slate-500 leading-relaxed px-4">
                 Diga adeus às aulas chatas. Utilize dinâmicas que transformam o aprendizado em uma grande brincadeira.
               </p>
            </div>
            <div className="text-center group">
               <div className="w-20 h-20 bg-amber-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                  <Award className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-black mb-4">Excelência de Ensino</h3>
               <p className="text-slate-500 leading-relaxed px-4">
                 Material alinhado com as competências necessárias para cada faixa etária do desenvolvimento infantil.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (Facebook Style) */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <FbComment 
              name="Maria Clara" 
              text="Material impecável! As pastoras da minha igreja usaram na colônia de férias e foi um sucesso total. Organização nota mil, as professoras amaram a variedade das dinâmicas." 
              time="2h atrás" 
              likes={42} 
              avatarColor="bg-blue-500" 
            />
            <FbComment 
              name="Juliana Santos" 
              text="Com certeza o melhor custo-benefício que já vi na área pedagógica. Facilitou muito minha vida na hora de planejar as aulas da semana. Vale cada centavo!" 
              time="5h atrás" 
              likes={18} 
              avatarColor="bg-emerald-500" 
            />
            <FbComment 
              name="Ana Paula" 
              text="Minha filha de 4 anos está super engajada. Ela pede para fazer as atividades todo dia antes de dormir. O PDF é muito bem feito e fácil de imprimir." 
              time="12h atrás" 
              likes={56} 
              avatarColor="bg-purple-500" 
            />
            <FbComment 
              name="Ricardo Mendes" 
              text="Comprei para usar no reforço escolar e os alunos pedem mais! Muito didático e lúdico." 
              time="1 dia atrás" 
              likes={24} 
              avatarColor="bg-orange-500" 
            />

            <div className="pt-8 text-center text-slate-400 font-bold uppercase text-[10px] tracking-widest border-t border-slate-50">
              Mais de 5.000 educadores já baixaram
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Offer */}
      <section id="oferta" className="py-24 px-4 bg-[#fcfcfd]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 text-center text-slate-900 relative overflow-hidden shadow-2xl border border-slate-100">
            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-6xl font-black mb-8 leading-tight">
                Receba <span className="text-sky-500 font-black">+1000 Dinâmicas</span> <br className="hidden md:block" /> para Professores de Português
              </h2>
              
              <div className="flex flex-col gap-5 max-w-sm mx-auto mb-12 text-left bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-700">+1000 Dinâmicas de Português</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-700">1.400+ Páginas de Conteúdo</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-700">Acesso Vitalício no E-mail</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 mb-10">
                <p className="text-slate-400 line-through text-xl font-bold">De R$ 47,00</p>
                <div className="flex items-baseline gap-2">
                   <p className="text-6xl md:text-8xl font-black text-slate-900 leading-none">R$ 9,90</p>
                </div>
                <p className="text-emerald-600 font-bold uppercase tracking-tighter mt-2">Pagamento único e seguro</p>
              </div>

              <button 
                onClick={() => window.location.href = 'https://pay.wiapy.com/jNR3Hb-QIZ'}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-10 rounded-full text-lg md:text-xl shadow-[0_20px_40px_rgba(5,150,105,0.2)] transition-all w-full flex items-center justify-center gap-3 transform hover:-translate-y-2 active:scale-95"
              >
                QUERO AS ATIVIDADES
                <ArrowRight className="w-6 h-6 opacity-50" />
              </button>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-60 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <div className="flex items-center gap-2"><Info className="w-4 h-4" /> ACESSO IMEDIATO</div>
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> COMPRA 100% PROTEGIDA</div>
              </div>
            </motion.div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-50 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-50 rounded-full blur-[80px]"></div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-[#fcfcfd]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-blue-50 text-brand-primary px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4 inline-block">FAQ</span>
            <h2 className="font-display text-4xl font-black text-slate-900 mb-4">
              Dúvidas Frequentes
            </h2>
            <p className="text-slate-500">Separamos as respostas para suas perguntas mais comuns</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <FaqItem 
              question="O material é digital?" 
              answer="Sim, o produto é 100% digital. Você receberá acesso a pastas organizadas contendo todos os arquivos em PDF prontos para baixar e imprimir quando desejar." 
            />
            <FaqItem 
              question="Como recebo acesso ao conteúdo?" 
              answer="Assim que sua compra for confirmada, você receberá um e-mail automático com os seus dados de acesso e o link direto para download de todo o material." 
            />
            <FaqItem 
              question="Posso imprimir as atividades?" 
              answer="Com certeza! Todos os PDFs foram formatados em alta resolução e no padrão A4, prontos para serem impressos em qualquer impressora doméstica ou em gráficas." 
            />
            <FaqItem 
              question="Para qual idade as atividades são indicadas?" 
              answer="As atividades abrangem crianças dos 2 aos 7 anos. Temos conteúdos específicos para Educação Infantil (Berçário e Maternal) e séries iniciais da Alfabetização." 
            />
            <FaqItem 
              question="Posso usar em sala de aula?" 
              answer="Sim, o material é perfeito para professores usarem como base pedagógica direta em sala, facilitando o planejamento e trazendo dinâmicas lúdicas para os alunos." 
            />
          </div>
        </div>
      </section>

      {/* Redeigned Guarantee Section */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-1 bg-gradient-to-r from-blue-100 via-emerald-100 to-blue-100 rounded-[3rem] shadow-xl shadow-slate-100/50">
            <div className="bg-white rounded-[2.9rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
              <div className="relative">
                <div className="absolute -inset-4 bg-emerald-50 rounded-full blur-xl"></div>
                <div className="relative w-32 h-32 md:w-48 md:h-48 bg-white shadow-2xl rounded-full border-4 border-emerald-500 flex items-center justify-center p-4">
                  <div className="flex flex-col items-center">
                    <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-emerald-500" />
                    <span className="text-[10px] font-black text-emerald-600 mt-2 uppercase tracking-tighter">Garantia Total</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-display text-3xl font-black text-slate-900 mb-4">Sua satisfação garantida <br className="hidden md:block" /> ou seu dinheiro de volta</h3>
                <p className="text-slate-600 leading-relaxed text-lg mb-8">
                  Queremos que você tenha total confiança no nosso material. Por isso, oferecemos uma <strong>garantia incondicional de 7 dias</strong>. Se as atividades não superarem suas expectativas, basta nos enviar uma mensagem e devolveremos 100% do seu valor pago.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full text-emerald-600 text-xs font-bold uppercase tracking-wider">
                     <CheckCircle2 className="w-4 h-4" /> Risco Zero
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-xs font-bold uppercase tracking-wider">
                     <CheckCircle2 className="w-4 h-4" /> Reembolso Facilitado
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center justify-center mb-20 text-center">
            <div className="space-y-6 max-w-2xl">
              <div className="flex flex-col items-center gap-3">
                 <span className="font-black text-2xl tracking-tight uppercase">EDUCAÇÃO INFANTIL</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Transformando a educação infantil através de materiais lúdicos, criativos e prontos para facilitar a vida do professor e o aprendizado das crianças.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center gap-8 pt-12 border-t border-white/5 text-slate-600 text-[10px] font-bold uppercase tracking-widest text-center">
            <div className="flex flex-wrap items-center justify-center gap-8">
               <div className="flex items-center gap-2">
                 Pagamento Seguro
               </div>
               <div className="flex items-center gap-2">
                 Acesso Imediato
               </div>
            </div>
            <p>&copy; {new Date().getFullYear()} EDUCAÇÃO INFANTIL • PRODUTO 100% DIGITAL • TODOS OS DIREITOS RESERVADOS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

