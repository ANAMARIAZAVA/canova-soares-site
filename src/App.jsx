import { Scale, Phone, MapPin } from 'lucide-react'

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
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-amber-400">Canova & Soares Advocacia</h1>
      <div className="flex gap-4">
        <Scale className="w-8 h-8 text-amber-400" />
        <Phone className="w-8 h-8 text-slate-200" />
        <MapPin className="w-8 h-8 text-slate-200" />
      </div>
    </div>
  );
}