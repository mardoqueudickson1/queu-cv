import { TemplateType } from "@/types/cv";
import { motion } from "framer-motion";
import { Check, Layout, Briefcase, Palette, Code, Crown, FileText } from "lucide-react";

interface TemplateSelectorProps {
  selected: TemplateType;
  onChange: (template: TemplateType) => void;
}

interface TemplateInfo {
  id: TemplateType;
  name: string;
  description: string;
  icon: React.ElementType;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  sampleData: {
    name: string;
    title: string;
    skills: string[];
  };
}

const templates: TemplateInfo[] = [
  {
    id: "modern",
    name: "Moderno",
    description: "Design clean com cores vibrantes",
    icon: Layout,
    colors: {
      primary: "bg-teal-600",
      secondary: "bg-slate-800",
      accent: "bg-teal-400",
    },
    sampleData: {
      name: "Ana Silva",
      title: "Designer UX/UI",
      skills: ["Figma", "React", "CSS"],
    },
  },
  {
    id: "classic",
    name: "Clássico",
    description: "Elegante e tradicional",
    icon: FileText,
    colors: {
      primary: "bg-slate-700",
      secondary: "bg-slate-100",
      accent: "bg-slate-500",
    },
    sampleData: {
      name: "Carlos Oliveira",
      title: "Gerente Financeiro",
      skills: ["Excel", "SAP", "Análise"],
    },
  },
  {
    id: "minimal",
    name: "Minimalista",
    description: "Simples e direto ao ponto",
    icon: FileText,
    colors: {
      primary: "bg-gray-600",
      secondary: "bg-gray-50",
      accent: "bg-gray-400",
    },
    sampleData: {
      name: "Lucia Santos",
      title: "Redatora",
      skills: ["SEO", "Blog", "Copy"],
    },
  },
  {
    id: "creative",
    name: "Criativo",
    description: "Ousado para áreas artísticas",
    icon: Palette,
    colors: {
      primary: "bg-purple-600",
      secondary: "bg-pink-100",
      accent: "bg-orange-400",
    },
    sampleData: {
      name: "Julia Costa",
      title: "Diretora de Arte",
      skills: ["Illustrator", "Motion", "3D"],
    },
  },
  {
    id: "executive",
    name: "Executivo",
    description: "Sofisticado para liderança",
    icon: Crown,
    colors: {
      primary: "bg-amber-700",
      secondary: "bg-stone-100",
      accent: "bg-amber-500",
    },
    sampleData: {
      name: "Roberto Mendes",
      title: "CEO & Fundador",
      skills: ["Estratégia", "M&A", "Liderança"],
    },
  },
  {
    id: "tech",
    name: "Tech",
    description: "Moderno para desenvolvedores",
    icon: Code,
    colors: {
      primary: "bg-emerald-600",
      secondary: "bg-slate-900",
      accent: "bg-cyan-400",
    },
    sampleData: {
      name: "Pedro Almeida",
      title: "Full Stack Developer",
      skills: ["TypeScript", "Node.js", "AWS"],
    },
  },
];

const TemplatePreview = ({ template, isSelected }: { template: TemplateInfo; isSelected: boolean }) => {
  const IconComponent = template.icon;
  
  return (
    <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white shadow-inner relative">
      {/* Header */}
      <div className={`h-1/4 ${template.colors.secondary} ${template.id === 'tech' ? 'bg-slate-900' : ''} p-2 flex flex-col justify-center`}>
        <div className={`h-2 w-2/3 rounded ${template.colors.primary} mb-1`} />
        <div className="text-[6px] font-semibold text-slate-700 truncate" style={{ color: template.id === 'tech' ? '#fff' : undefined }}>
          {template.sampleData.name}
        </div>
        <div className="text-[5px] text-slate-500 truncate" style={{ color: template.id === 'tech' ? 'rgba(255,255,255,0.7)' : undefined }}>
          {template.sampleData.title}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-2 space-y-2">
        {/* Skills */}
        <div className="flex flex-wrap gap-1">
          {template.sampleData.skills.map((skill, i) => (
            <span 
              key={i} 
              className={`text-[4px] px-1 py-0.5 rounded ${template.colors.accent}/20`}
              style={{ 
                backgroundColor: template.id === 'creative' ? 'rgba(249, 115, 22, 0.2)' : 
                               template.id === 'executive' ? 'rgba(180, 83, 9, 0.15)' :
                               template.id === 'tech' ? 'rgba(34, 211, 238, 0.2)' : undefined
              }}
            >
              {skill}
            </span>
          ))}
        </div>
        
        {/* Experience lines */}
        <div className="space-y-1">
          <div className={`h-1.5 rounded ${template.colors.primary} w-1/3`} />
          <div className="h-1 w-full rounded bg-slate-200" />
          <div className="h-1 w-4/5 rounded bg-slate-200" />
          <div className="h-1 w-2/3 rounded bg-slate-200" />
        </div>
        
        {/* Education lines */}
        <div className="space-y-1 mt-2">
          <div className={`h-1.5 rounded ${template.colors.primary} w-1/4`} />
          <div className="h-1 w-3/4 rounded bg-slate-200" />
          <div className="h-1 w-1/2 rounded bg-slate-200" />
        </div>
      </div>
      
      {/* Icon Badge */}
      <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full ${template.colors.primary} flex items-center justify-center opacity-50`}>
        <IconComponent className="w-2.5 h-2.5 text-white" />
      </div>
    </div>
  );
};

const TemplateSelector = ({ selected, onChange }: TemplateSelectorProps) => {
  return (
    <div className="form-section space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Layout className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Template</h3>
          <p className="text-sm text-muted-foreground">Escolha o estilo do seu currículo</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {templates.map((template) => (
          <motion.button
            key={template.id}
            type="button"
            onClick={() => onChange(template.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative p-3 rounded-xl border-2 text-left transition-all duration-200 ${
              selected === template.id
                ? "border-accent bg-accent/5 shadow-lg shadow-accent/10"
                : "border-border hover:border-accent/30 hover:bg-muted/50"
            }`}
          >
            {/* Template Preview */}
            <TemplatePreview template={template} isSelected={selected === template.id} />

            <div className="mt-3">
              <div className="flex items-center gap-2">
                <template.icon className={`w-4 h-4 ${selected === template.id ? 'text-accent' : 'text-muted-foreground'}`} />
                <h4 className="font-semibold text-foreground text-sm">{template.name}</h4>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{template.description}</p>
            </div>

            {selected === template.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-lg"
              >
                <Check className="w-4 h-4 text-accent-foreground" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
