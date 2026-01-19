import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ArrowLeft, Eye, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CVData, defaultCVData } from "@/types/cv";
import PersonalInfoForm from "./PersonalInfoForm";
import ExperienceForm from "./ExperienceForm";
import EducationForm from "./EducationForm";
import SkillsForm from "./SkillsForm";
import TemplateSelector from "./TemplateSelector";
import CVPreview from "./CVPreview";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useToast } from "@/hooks/use-toast";

interface CVBuilderProps {
  onBack: () => void;
}

const CVBuilder = ({ onBack }: CVBuilderProps) => {
  const [cvData, setCvData] = useState<CVData>(() => {
    const saved = localStorage.getItem("procv-data");
    return saved ? JSON.parse(saved) : defaultCVData;
  });
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem("procv-data", JSON.stringify(cvData));
  }, [cvData]);

  const handleExportPDF = async () => {
    if (!previewRef.current) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

      const fileName = cvData.personalInfo.fullName
        ? `CV_${cvData.personalInfo.fullName.replace(/\s+/g, "_")}.pdf`
        : "meu_curriculo.pdf";

      pdf.save(fileName);

      toast({
        title: "PDF exportado com sucesso!",
        description: "Seu currículo foi baixado.",
      });
    } catch (error) {
      toast({
        title: "Erro ao exportar",
        description: "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Voltar</span>
              </Button>
              <div className="h-6 w-px bg-border" />
              <h1 className="font-semibold text-foreground">Editor de Currículo</h1>
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Preview Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="lg:hidden gap-2"
              >
                {showPreview ? (
                  <>
                    <Edit3 className="w-4 h-4" />
                    Editar
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    Prévia
                  </>
                )}
              </Button>

              <Button
                variant="gradient"
                size="sm"
                onClick={handleExportPDF}
                disabled={isExporting}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {isExporting ? "Exportando..." : "Baixar PDF"}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`space-y-6 ${showPreview ? "hidden lg:block" : ""}`}
          >
            <TemplateSelector
              selected={cvData.template}
              onChange={(template) => setCvData({ ...cvData, template })}
            />
            
            <PersonalInfoForm
              data={cvData.personalInfo}
              onChange={(personalInfo) => setCvData({ ...cvData, personalInfo })}
            />

            <ExperienceForm
              data={cvData.experiences}
              onChange={(experiences) => setCvData({ ...cvData, experiences })}
            />

            <EducationForm
              data={cvData.education}
              onChange={(education) => setCvData({ ...cvData, education })}
            />

            <SkillsForm
              data={cvData.skills}
              onChange={(skills) => setCvData({ ...cvData, skills })}
            />
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${showPreview ? "" : "hidden lg:block"}`}
          >
            <div className="sticky top-24">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Pré-visualização</h2>
                <span className="text-sm text-muted-foreground">
                  Atualiza em tempo real
                </span>
              </div>
              <div className="bg-muted/30 rounded-xl p-4 overflow-auto max-h-[calc(100vh-200px)]">
                <CVPreview ref={previewRef} data={cvData} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CVBuilder;
