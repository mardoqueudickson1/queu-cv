import { CVData } from "@/types/cv";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { forwardRef } from "react";

interface CVPreviewProps {
  data: CVData;
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez"
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
};

const CVPreview = forwardRef<HTMLDivElement, CVPreviewProps>(({ data }, ref) => {
  const { personalInfo, experiences, education, skills, template } = data;

  const getTemplateStyles = () => {
    switch (template) {
      case "modern":
        return {
          accentColor: "rgb(15, 118, 110)",
          headerBg: "linear-gradient(135deg, rgb(15, 23, 42) 0%, rgb(30, 41, 59) 100%)",
          headerText: "white",
          sectionTitle: "border-l-4 border-teal-500 pl-3",
          skillBg: "rgba(15, 118, 110, 0.1)",
          bodyBg: "white",
        };
      case "classic":
        return {
          accentColor: "rgb(30, 41, 59)",
          headerBg: "rgb(248, 250, 252)",
          headerText: "rgb(15, 23, 42)",
          sectionTitle: "border-b-2 border-slate-200 pb-1",
          skillBg: "rgba(30, 41, 59, 0.08)",
          bodyBg: "white",
        };
      case "minimal":
        return {
          accentColor: "rgb(100, 116, 139)",
          headerBg: "transparent",
          headerText: "rgb(15, 23, 42)",
          sectionTitle: "uppercase tracking-wider text-sm",
          skillBg: "rgba(100, 116, 139, 0.1)",
          bodyBg: "white",
        };
      case "creative":
        return {
          accentColor: "rgb(147, 51, 234)",
          headerBg: "linear-gradient(135deg, rgb(147, 51, 234) 0%, rgb(236, 72, 153) 100%)",
          headerText: "white",
          sectionTitle: "border-l-4 border-purple-500 pl-3",
          skillBg: "rgba(147, 51, 234, 0.1)",
          bodyBg: "linear-gradient(180deg, rgb(253, 242, 248) 0%, white 100%)",
        };
      case "executive":
        return {
          accentColor: "rgb(180, 83, 9)",
          headerBg: "linear-gradient(135deg, rgb(28, 25, 23) 0%, rgb(68, 64, 60) 100%)",
          headerText: "rgb(245, 245, 244)",
          sectionTitle: "border-b-2 border-amber-600 pb-1",
          skillBg: "rgba(180, 83, 9, 0.1)",
          bodyBg: "rgb(250, 250, 249)",
        };
      case "tech":
        return {
          accentColor: "rgb(16, 185, 129)",
          headerBg: "linear-gradient(135deg, rgb(15, 23, 42) 0%, rgb(17, 24, 39) 100%)",
          headerText: "rgb(34, 211, 238)",
          sectionTitle: "border-l-4 border-emerald-500 pl-3 font-mono",
          skillBg: "rgba(16, 185, 129, 0.15)",
          bodyBg: "rgb(248, 250, 252)",
        };
      default:
        return {
          accentColor: "rgb(15, 118, 110)",
          headerBg: "rgb(15, 23, 42)",
          headerText: "white",
          sectionTitle: "border-l-4 border-teal-500 pl-3",
          skillBg: "rgba(15, 118, 110, 0.1)",
          bodyBg: "white",
        };
    }
  };

  const styles = getTemplateStyles();

  const hasContent = personalInfo.fullName || experiences.length > 0 || education.length > 0 || skills.length > 0;

  if (!hasContent) {
    return (
      <div ref={ref} className="cv-preview rounded-lg p-8 min-h-[800px] flex items-center justify-center">
        <div className="text-center text-slate-400">
          <p className="text-lg font-medium mb-2">Pré-visualização do Currículo</p>
          <p className="text-sm">Preencha os campos ao lado para ver seu currículo aqui</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={ref} 
      className="cv-preview rounded-lg overflow-hidden min-h-[800px]"
      style={{ background: styles.bodyBg }}
    >
      {/* Header */}
      <div
        className={`p-8 ${template === 'tech' ? 'font-mono' : ''}`}
        style={{ background: styles.headerBg }}
      >
        <h1
          className={`text-3xl font-bold mb-2 ${template === 'creative' ? 'tracking-tight' : ''}`}
          style={{ color: styles.headerText }}
        >
          {personalInfo.fullName || "Seu Nome"}
        </h1>
        
        <div
          className="flex flex-wrap gap-4 text-sm mt-4"
          style={{ 
            color: template === "classic" ? "rgb(71, 85, 105)" : 
                   template === "tech" ? "rgba(34, 211, 238, 0.8)" :
                   "rgba(255,255,255,0.8)" 
          }}
        >
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-4 h-4" />
              {personalInfo.linkedin}
            </span>
          )}
        </div>
      </div>

      <div className={`p-8 space-y-6 ${template === 'tech' ? 'font-mono' : ''}`}>
        {/* Summary */}
        {personalInfo.summary && (
          <div>
            <h2
              className={`text-lg font-semibold mb-3 ${styles.sectionTitle}`}
              style={{ color: styles.accentColor }}
            >
              {template === 'tech' ? '// Resumo Profissional' : 'Resumo Profissional'}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div>
            <h2
              className={`text-lg font-semibold mb-4 ${styles.sectionTitle}`}
              style={{ color: styles.accentColor }}
            >
              {template === 'tech' ? '// Experiência Profissional' : 'Experiência Profissional'}
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className={template === 'executive' ? 'border-l-2 border-amber-200 pl-4' : ''}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-semibold text-slate-800">{exp.position}</h3>
                      <p className={`text-slate-600 ${template === 'creative' ? 'italic' : ''}`}>{exp.company}</p>
                    </div>
                    <span className="text-sm text-slate-500">
                      {formatDate(exp.startDate)} - {exp.current ? "Presente" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2
              className={`text-lg font-semibold mb-4 ${styles.sectionTitle}`}
              style={{ color: styles.accentColor }}
            >
              {template === 'tech' ? '// Formação Acadêmica' : 'Formação Acadêmica'}
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className={template === 'executive' ? 'border-l-2 border-amber-200 pl-4' : ''}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-semibold text-slate-800">
                        {edu.degree} {edu.field && `em ${edu.field}`}
                      </h3>
                      <p className={`text-slate-600 ${template === 'creative' ? 'italic' : ''}`}>{edu.institution}</p>
                    </div>
                    <span className="text-sm text-slate-500">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                  {edu.description && (
                    <p className="text-sm text-slate-600 mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2
              className={`text-lg font-semibold mb-4 ${styles.sectionTitle}`}
              style={{ color: styles.accentColor }}
            >
              {template === 'tech' ? '// Habilidades' : 'Habilidades'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className={`px-3 py-1 rounded-full text-sm ${template === 'tech' ? 'rounded-md font-mono' : ''} ${template === 'creative' ? 'rounded-lg' : ''}`}
                  style={{
                    backgroundColor: styles.skillBg,
                    color: styles.accentColor,
                  }}
                >
                  {template === 'tech' ? `<${skill.name}/>` : skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

CVPreview.displayName = "CVPreview";

export default CVPreview;
