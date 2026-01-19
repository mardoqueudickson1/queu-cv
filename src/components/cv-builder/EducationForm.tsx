import { Education } from "@/types/cv";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

const EducationForm = ({ data, onChange }: EducationFormProps) => {
  const addEducation = () => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    onChange([...data, newEducation]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(
      data.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  const removeEducation = (id: string) => {
    onChange(data.filter((edu) => edu.id !== id));
  };

  return (
    <div className="form-section space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Formação Acadêmica</h3>
            <p className="text-sm text-muted-foreground">Sua educação e certificações</p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addEducation}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Adicionar
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {data.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 text-muted-foreground"
          >
            <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma formação adicionada</p>
            <p className="text-sm">Clique em "Adicionar" para começar</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {data.map((education, index) => (
              <motion.div
                key={education.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 rounded-lg border border-border bg-muted/30 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Formação {index + 1}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEducation(education.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label>Instituição</Label>
                    <Input
                      value={education.institution}
                      onChange={(e) =>
                        updateEducation(education.id, "institution", e.target.value)
                      }
                      placeholder="Universidade de São Paulo"
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Grau</Label>
                    <Input
                      value={education.degree}
                      onChange={(e) =>
                        updateEducation(education.id, "degree", e.target.value)
                      }
                      placeholder="Bacharelado"
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Área de Estudo</Label>
                    <Input
                      value={education.field}
                      onChange={(e) =>
                        updateEducation(education.id, "field", e.target.value)
                      }
                      placeholder="Ciência da Computação"
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Data de Início</Label>
                    <Input
                      type="month"
                      value={education.startDate}
                      onChange={(e) =>
                        updateEducation(education.id, "startDate", e.target.value)
                      }
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Data de Conclusão</Label>
                    <Input
                      type="month"
                      value={education.endDate}
                      onChange={(e) =>
                        updateEducation(education.id, "endDate", e.target.value)
                      }
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Descrição (opcional)</Label>
                    <Textarea
                      value={education.description || ""}
                      onChange={(e) =>
                        updateEducation(education.id, "description", e.target.value)
                      }
                      placeholder="Atividades extracurriculares, projetos, conquistas..."
                      className="mt-1.5 min-h-[80px] input-elegant resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EducationForm;
