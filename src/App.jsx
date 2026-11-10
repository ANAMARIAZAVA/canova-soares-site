import { useState } from 'react';
import { 
  Shield, 
  Scale, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X,
  Clock,
  Send,
  UserCheck,
  MessageCircle // <-- Verifique se esta linha está aqui
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('empresarial');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const practiceAreas = {
    empresarial: {
      title: "Direito Empresarial & Societário",
      desc: "Assessoria jurídica estratégica para empresas em crescimento, reestruturações e governança corporativa.",
      items: [
        "Fusões, Aquisições e Reorganização Societária",
        "Governança Corporativa e Compliance",
        "Planejamento Sucessório e Patrimonial",
        "Contratos Empresariais Nacionais e Internacionais"
      ]
    },
    civil: {
      title: "Direito Civil & Contratos Complexos",
      desc: "Proteção patrimonial, gestão de riscos de litígios e estruturação contratual de alta complexidade.",
      items: [
        "Responsabilidade Civil e Indemnizações",
        "Direito Imobiliário e Operações Estruturadas",
        "Planejamento Sucessório e Família",
        "Disputas Contratuais e Arbitragem"
      ]
    },
    trabalhista: {
      title: "Direito Trabalhista Estratégico",
      desc: "Gestão preventiva e defesa patronal focada na redução de passivos e conformidade legal.",
      items: [
        "Consultoria Preventiva e Auditoria Trabalhista",
        "Defesa em Ações Trabalhistas Individuais e Coletivas",
        "Negociação Coletiva com Sindicatos",
        "Adequação de Políticas Internas de Recursos Humanos"
      ]
    },
    tributario: {
      title: "Direito Tributário & Fiscal",
      desc: "Otimização da carga tributária e recuperação de créditos com estrito rigor técnico.",
      items: [
        "Planejamento Tributário Nacional e Internacional",
        "Recuperação de Créditos Tributários",
        "Contencioso Administrativo e Judicial",
        "Defesa em Autos de Infração"
      ]
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] text-[#1A2421] font-sans selection:bg-[#1E4E45] selection:text-white">
      
      {/* TOP BAR INSTITUCIONAL */}
      <div className="bg-[#13332D] text-white/80 py-2.5 text-xs border-b border-[#1E4E45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-300" /> (14) 3815-0000</span>
            <span className="hidden md:flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-emerald-300" /> contato@canovasoares.com.br</span>
            <span className="hidden lg:flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-300" /> Botucatu - SP</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-emerald-200/90 font-medium">
            <Clock className="w-3 h-3" />
            <span>Atendimento: Seg. a Sex. das 08h30 às 18h00</span>
          </div>
        </div>
      </div>

      {/* NAVBAR PRINCIPAL */}
      <header className="sticky top-0 z-50 bg-[#F8F9F8]/95 backdrop-blur-md border-b border-[#1E4E45]/15 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#inicio" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-lg border border-[#1E4E45]/30 flex items-center justify-center bg-[#1E4E45]/10 group-hover:bg-[#1E4E45] group-hover:text-white text-[#1E4E45] transition-all duration-300 shadow-sm">
                <Scale className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#1E4E45] leading-none">
                  CANOVA <span className="font-sans font-normal text-xl text-[#1E4E45]/70">&</span> SOARES
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#1E4E45]/80 font-bold mt-1">
                  Advocacia Estratégica
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#inicio" className="text-sm font-semibold tracking-wide text-[#1A2421]/80 hover:text-[#1E4E45] transition-colors">INÍCIO</a>
              <a href="#escritorio" className="text-sm font-semibold tracking-wide text-[#1A2421]/80 hover:text-[#1E4E45] transition-colors">O ESCRITÓRIO</a>
              <a href="#socios" className="text-sm font-semibold tracking-wide text-[#1A2421]/80 hover:text-[#1E4E45] transition-colors">SÓCIOS</a>
              <a href="#atuacao" className="text-sm font-semibold tracking-wide text-[#1A2421]/80 hover:text-[#1E4E45] transition-colors">ÁREAS DE ATUAÇÃO</a>
              <a href="#contato" className="text-sm font-semibold tracking-wide text-[#1A2421]/80 hover:text-[#1E4E45] transition-colors">CONTATO</a>
            </nav>

            {/* CTA Desktop Button - WhatsApp */}
            <a 
              href="https://wa.me/5514999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#1E4E45] hover:bg-[#13332D] text-white px-7 py-3.5 rounded-lg text-sm font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#1E4E45]/30 hover:-translate-y-0.5 border border-[#1E4E45]/20"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com Advogado
            </a>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#1E4E45] p-2 rounded-lg hover:bg-[#1E4E45]/10"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-[#1E4E45]/15 flex flex-col space-y-3 pb-2 bg-[#F8F9F8]">
              <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="text-[#1A2421] hover:text-[#1E4E45] py-2 text-sm font-semibold border-b border-gray-100">INÍCIO</a>
              <a href="#escritorio" onClick={() => setMobileMenuOpen(false)} className="text-[#1A2421] hover:text-[#1E4E45] py-2 text-sm font-semibold border-b border-gray-100">O ESCRITÓRIO</a>
              <a href="#socios" onClick={() => setMobileMenuOpen(false)} className="text-[#1A2421] hover:text-[#1E4E45] py-2 text-sm font-semibold border-b border-gray-100">SÓCIOS</a>
              <a href="#atuacao" onClick={() => setMobileMenuOpen(false)} className="text-[#1A2421] hover:text-[#1E4E45] py-2 text-sm font-semibold border-b border-gray-100">ÁREAS DE ATUAÇÃO</a>
              <a href="#contato" onClick={() => setMobileMenuOpen(false)} className="text-[#1A2421] hover:text-[#1E4E45] py-2 text-sm font-semibold">CONTATO</a>
            </div>
          )}
        </div>
      </header>

      
             {/* HERO SECTION */}
      <section 
        id="inicio" 
        className="relative min-h-[90vh] flex items-center justify-center py-20 overflow-hidden border-b border-[#1E4E45]/15 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/estatuajusti.png')" }}
      >
        {/* Overlay em degradê: escuro no topo e transparente na base para mostrar a estátua */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A17]/90 via-[#0A1A17]/60 to-[#0A1A17]/20"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#B8935F]/40 bg-[#B8935F]/20 text-[#E5C79E] text-xs font-bold tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
            <Shield className="w-3.5 h-3.5" />
            <span>Excelência & Tradição Jurídica</span>
          </div>

          {/* Título */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight max-w-4xl mx-auto leading-[1.15] drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
            Rigor técnico, ética e soluções jurídicas de alto impacto.
          </h1>

          {/* Subtítulo */}
          <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            Representação jurídica preventiva e litigiosa de alta performance para proteger o seu patrimônio e impulsionar os seus negócios.
          </p>

                    {/* Botões Principais */}
          <div className="mt-12 flex flex-col lg:flex-row items-center justify-center gap-4 w-full px-4">
            
            {/* Botão 1: WhatsApp */}
            <a 
              href="https://wa.me/5514999999999" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 h-14 bg-black/40 hover:bg-black/60 border border-white/20 text-white font-bold text-[11px] sm:text-xs tracking-widest uppercase rounded-lg transition-all flex items-center justify-center space-x-2 backdrop-blur-md whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Falar no WhatsApp</span>
            </a>

            {/* Botão 2: Agendar Consulta */}
            <a 
              href="#contato" 
              className="w-full sm:w-auto px-6 h-14 bg-black/40 hover:bg-black/60 border border-white/20 text-white font-bold text-[11px] sm:text-xs tracking-widest uppercase rounded-lg transition-all flex items-center justify-center space-x-2 backdrop-blur-md whitespace-nowrap"
            >
              <span>Agendar Consulta</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Botão 3: Especialidades */}
            <a 
              href="#atuacao" 
              className="w-full sm:w-auto px-6 h-14 bg-black/40 hover:bg-black/60 border border-white/20 text-white font-bold text-[11px] sm:text-xs tracking-widest uppercase rounded-lg transition-all flex items-center justify-center backdrop-blur-md whitespace-nowrap"
            >
              Conhecer Especialidades
            </a>

          </div>
        </div>
      </section>

      {/* METRICAS / PILARES */}
      <section className="py-12 bg-white border-b border-[#1E4E45]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-gray-100">
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45]">Atendimento</p>
              <p className="text-xs uppercase tracking-widest text-[#1A2421]/60 mt-2 font-bold">Personalizado</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45]">Rigor Técnico</p>
              <p className="text-xs uppercase tracking-widest text-[#1A2421]/60 mt-2 font-bold">Análise aprofundada</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45]">Agilidade Digital</p>
              <p className="text-xs uppercase tracking-widest text-[#1A2421]/60 mt-2 font-bold">Gestão transparente</p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45]">Sigilo Absoluto</p>
              <p className="text-xs uppercase tracking-widest text-[#1A2421]/60 mt-2 font-bold">Ética e Segurança</p>
            </div>
          </div>
        </div>
      </section>

      {/* O ESCRITÓRIO */}
      <section id="escritorio" className="py-24 border-b border-[#1E4E45]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#1E4E45] uppercase">Tradição & Inovação</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45] mt-2 leading-tight">
                  Compromisso inabalável com a defesa dos seus direitos e negócios.
                </h2>
              </div>

              <p className="text-[#1A2421]/80 leading-relaxed font-normal">
                O escritório <strong>Canova & Soares Advocacia</strong> foi fundado com o objetivo de oferecer serviços jurídicos corporativos e individuais de alto nível. Combinamos profunda experiência técnica com uma visão moderna do direito.
              </p>
              <p className="text-[#1A2421]/80 leading-relaxed font-normal">
                Entendemos que cada demanda exige uma abordagem estratégica e personalizada. Por isso, atuamos diretamente ao lado do cliente para prevenir riscos e estruturar negociações seguras.
              </p>

              <div className="pt-2 space-y-3">
                <div className="flex items-center space-x-3 text-[#1A2421] text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E45] shrink-0" />
                  <span>Atendimento direto por sócios seniores</span>
                </div>
                <div className="flex items-center space-x-3 text-[#1A2421] text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E45] shrink-0" />
                  <span>Relatórios periódicos de acompanhamento processual</span>
                </div>
                <div className="flex items-center space-x-3 text-[#1A2421] text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E45] shrink-0" />
                  <span>Foco em resoluções céleres e resultados eficazes</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-[#1E4E45]/15 p-8 sm:p-10 relative overflow-hidden shadow-xl shadow-[#1E4E45]/5">
                <div className="w-12 h-12 rounded-xl bg-[#1E4E45]/10 flex items-center justify-center text-[#1E4E45] mb-6">
                  <Award className="w-6 h-6" />
                </div>
                <blockquote className="relative z-10 text-lg font-serif text-[#1E4E45] italic leading-relaxed">
                  "Nossa missão é transformar desafios jurídicos complexos em soluções claras, ágeis e seguras para nossos clientes."
                </blockquote>
                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-[#1E4E45]">Canova & Soares</p>
                    <p className="text-xs text-[#1E4E45]/70 uppercase tracking-wider font-semibold">Corpo Jurídico</p>
                  </div>
                  <UserCheck className="w-6 h-6 text-[#1E4E45]/40" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SÓCIOS */}
      <section id="socios" className="py-24 bg-[#F8F9F8] border-b border-[#1E4E45]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Título da Seção */}
          <div className="text-left mb-12 max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#1A2421] tracking-tight">
              Os <span className="text-[#B8935F] italic font-normal">sócios</span>
            </h2>
          </div>

          {/* Grid de Sócios - 2 colunas centralizadas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Sócio 1: Dr. Canova */}
            <div className="flex flex-col">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[11px] font-bold text-[#1A2421] tracking-wide shadow-sm">
                  OAB/SP 118.204
                </div>
                <img 
                  src="/henrique.jpg" 
                  alt="Dr. Canova" 
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="text-2xl font-serif text-[#1A2421] mt-5 font-medium">
                Dr. Canova
              </h3>
            </div>

            {/* Sócio 2: Dr. Túlio Werner Soares */}
            <div className="flex flex-col">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-200">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[11px] font-bold text-[#1A2421] tracking-wide shadow-sm">
                  OAB/SP 241.560
                </div>
                
                <img 
                  src="/Soares.jpg" 
                  alt="Dr. Túlio Werner Soares" 
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
                
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <p className="text-white text-xs font-medium leading-tight drop-shadow-md">
                    Especialista em Contratos Complexos e Contencioso Estratégico.
                  </p>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-[#1A2421] mt-5 font-medium">
                Dr. Túlio Werner Soares
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO (ABAS INTERATIVAS REFINADAS) */}
      <section id="atuacao" className="py-24 border-b border-[#1E4E45]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#1E4E45] uppercase">Especialidades</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45] mt-2">
              Áreas de Atuação Estratégica
            </h2>
            <p className="mt-4 text-[#1A2421]/75">
              Selecione uma área abaixo para explorar nossas soluções jurídicas personalizadas.
            </p>
          </div>

          {/* Abas */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#1E4E45]/5 p-2 rounded-xl">
            {Object.keys(practiceAreas).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`py-3.5 px-4 text-xs font-bold tracking-wider uppercase transition-all rounded-lg text-center ${
                  activeTab === key
                    ? 'bg-[#1E4E45] text-white shadow-md'
                    : 'text-[#1A2421]/70 hover:text-[#1E4E45] hover:bg-white/60'
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          {/* Conteúdo da Aba */}
          <div className="mt-8 bg-white border border-[#1E4E45]/15 p-8 sm:p-10 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#1E4E45] mb-3">
              {practiceAreas[activeTab].title}
            </h3>
            <p className="text-[#1A2421]/80 text-base mb-8 leading-relaxed">
              {practiceAreas[activeTab].desc}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {practiceAreas[activeTab].items.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-4 rounded-xl bg-[#F8F9F8] border border-gray-100">
                  <ArrowRight className="w-4 h-4 text-[#1E4E45] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#1A2421]">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CONTATO & FORMULÁRIO */}
      <section id="contato" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#1E4E45] uppercase">Fale Conosco</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1E4E45] mt-2">
                  Agende uma Consulta Institucional
                </h2>
                <p className="mt-4 text-[#1A2421]/75 leading-relaxed">
                  Nossa equipe está pronta para avaliar a sua demanda com total confidencialidade e rigor técnico.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#1E4E45]/10 flex items-center justify-center text-[#1E4E45] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#1E4E45] uppercase tracking-wider font-bold">Telefone Directo</p>
                    <p className="text-[#1A2421] font-semibold text-base mt-0.5">(14) 3815-0000</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#1E4E45]/10 flex items-center justify-center text-[#1E4E45] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#1E4E45] uppercase tracking-wider font-bold">E-mail Institucional</p>
                    <p className="text-[#1A2421] font-semibold text-base mt-0.5">contato@canovasoares.com.br</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#1E4E45]/10 flex items-center justify-center text-[#1E4E45] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#1E4E45] uppercase tracking-wider font-bold">Endereço</p>
                    <p className="text-[#1A2421] font-semibold text-base mt-0.5">Botucatu - SP</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulário de Envio */}
            <div className="lg:col-span-7 bg-white border border-[#1E4E45]/15 p-8 sm:p-10 rounded-2xl shadow-xl shadow-[#1E4E45]/5">
              {formSubmitted ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#1E4E45] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#1E4E45] font-bold">Mensagem Enviada com Sucesso</h3>
                  <p className="text-[#1A2421]/70 text-sm max-w-md mx-auto">
                    Agradecemos o contacto. A nossa equipa analisará o seu caso e retornará em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-serif font-bold text-[#1E4E45] mb-4">Envie uma Mensagem</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#1E4E45] font-bold mb-2">Nome Completo</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Seu nome ou Razão Social"
                        className="w-full bg-[#F8F9F8] border border-gray-200 rounded-lg px-4 py-3.5 text-[#1A2421] text-sm focus:outline-none focus:border-[#1E4E45] focus:ring-1 focus:ring-[#1E4E45] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#1E4E45] font-bold mb-2">E-mail Corporativo</label>
                      <input 
                        type="email" 
                        required
                        placeholder="seu.email@empresa.com"
                        className="w-full bg-[#F8F9F8] border border-gray-200 rounded-lg px-4 py-3.5 text-[#1A2421] text-sm focus:outline-none focus:border-[#1E4E45] focus:ring-1 focus:ring-[#1E4E45] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E4E45] font-bold mb-2">Mensagem / Resumo da Demanda</label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Descreva resumidamente a sua necessidade jurídica..."
                      className="w-full bg-[#F8F9F8] border border-gray-200 rounded-lg px-4 py-3.5 text-[#1A2421] text-sm focus:outline-none focus:border-[#1E4E45] focus:ring-1 focus:ring-[#1E4E45] transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#1E4E45] hover:bg-[#13332D] text-white font-bold text-xs tracking-widest uppercase rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Mensagem
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* RODAPÉ INSTITUCIONAL */}
      <footer className="bg-[#13332D] text-white py-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Scale className="w-5 h-5 text-emerald-300" />
              <span className="font-serif font-bold text-white text-base">CANOVA & SOARES ADVOCACIA</span>
            </div>
            <p className="text-center md:text-right text-white/70">
              © {new Date().getFullYear()} Canova & Soares Advocacia. Todos os direitos reservados.
            </p>
          </div>
          <div className="border-t border-white/10 pt-4 text-center md:text-left text-white/60 text-[11px] leading-relaxed">
            Aviso Legal: O conteúdo deste site é meramente informativo e não constitui consulta jurídica formal. Em conformidade com o Provimento nº 205/2021 da Ordem dos Advogados do Brasil (OAB).
          </div>
        </div>
      </footer>

    </div>
  );
}