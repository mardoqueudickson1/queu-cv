import { Experience } from "@/types/cv";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Briefcase, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

const ExperienceForm = ({ data, onChange }: ExperienceFormProps) => {
  const addExperience = () => {
    const newExperience: Experience = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(
      data.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  const removeExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id));
  };

  return (
    <div className="form-section space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Experiência Profissional</h3>
            <p className="text-sm text-muted-foreground">Seus trabalhos anteriores</p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addExperience}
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
            <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma experiência adicionada</p>
            <p className="text-sm">Clique em "Adicionar" para começar</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {data.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 rounded-lg border border-border bg-muted/30 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Experiência {index + 1}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(experience.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Cargo</Label>
                    <Input
                      value={experience.position}
                      onChange={(e) =>
                        updateExperience(experience.id, "position", e.target.value)
                      }
                      placeholder="Desenvolvedor Full Stack"
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Empresa</Label>
                    <Input
                      value={experience.company}
                      onChange={(e) =>
                        updateExperience(experience.id, "company", e.target.value)
                      }
                      placeholder="Nome da Empresa"
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Data de Início</Label>
                    <Input
                      type="month"
                      value={experience.startDate}
                      onChange={(e) =>
                        updateExperience(experience.id, "startDate", e.target.value)
                      }
                      className="mt-1.5 input-elegant"
                    />
                  </div>
                  <div>
                    <Label>Data de Término</Label>
                    <Input
                      type="month"
                      value={experience.endDate}
                      onChange={(e) =>
                        updateExperience(experience.id, "endDate", e.target.value)
                      }
                      disabled={experience.current}
                      className="mt-1.5 input-elegant"
                    />
                    <div className="flex items-center gap-2 mt-2">
                      <Checkbox
                        id={`current-${experience.id}`}
                        checked={experience.current}
                        onCheckedChange={(checked) =>
                          updateExperience(experience.id, "current", checked as boolean)
                        }
                      />
                      <Label htmlFor={`current-${experience.id}`} className="text-sm font-normal cursor-pointer">
                        Trabalho atual
                      </Label>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Label>Descrição das Atividades</Label>
                    <Textarea
                      value={experience.description}
                      onChange={(e) =>
                        updateExperience(experience.id, "description", e.target.value)
                      }
                      placeholder="Descreva suas principais responsabilidades e conquistas..."
                      className="mt-1.5 min-h-[100px] input-elegant resize-none"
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

export default ExperienceForm;
