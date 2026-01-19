import { motion } from "framer-motion";
import { 
  FileText, 
  Palette, 
  Download, 
  Smartphone, 
  Zap, 
  Shield,
  Edit3,
  Layout
} from "lucide-react";

const features = [
  {
    icon: Edit3,
    title: "Editor Visual",
    description: "Interface intuitiva com edição em tempo real. Veja as mudanças instantaneamente.",
  },
  {
    icon: Layout,
    title: "Templates Profissionais",
    description: "Escolha entre diversos modelos modernos e aprovados por recrutadores.",
  },
  {
    icon: Download,
    title: "Exportar em PDF",
    description: "Baixe seu currículo em alta qualidade, pronto para enviar.",
  },
  {
    icon: Smartphone,
    title: "Responsivo",
    description: "Crie no celular ou computador. Funciona em qualquer dispositivo.",
  },
  {
    icon: Zap,
    title: "Rápido e Simples",
    description: "Sem cadastro, sem complicação. Comece a criar em segundos.",
  },
  {
    icon: Shield,
    title: "Seus Dados Seguros",
    description: "Salvamento automático no navegador. Seus dados ficam com você.",
  },
];

const Features = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Recursos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tudo que você precisa para{" "}
            <span className="gradient-text">se destacar</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ferramentas profissionais, agora acessíveis para todos.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-medium"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
