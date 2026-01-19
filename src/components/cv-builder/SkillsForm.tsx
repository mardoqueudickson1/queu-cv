import { Skill } from "@/types/cv";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wrench, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface SkillsFormProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

const levelLabels: Record<Skill["level"], string> = {
  beginner: "Iniciante",
  intermediate: "Intermediário",
  advanced: "Avançado",
  expert: "Especialista",
};

const SkillsForm = ({ data, onChange }: SkillsFormProps) => {
  const [newSkill, setNewSkill] = useState("");
  const [newLevel, setNewLevel] = useState<Skill["level"]>("intermediate");

  const addSkill = () => {
    if (!newSkill.trim()) return;
    
    const skill: Skill = {
      id: crypto.randomUUID(),
      name: newSkill.trim(),
      level: newLevel,
    };
    onChange([...data, skill]);
    setNewSkill("");
  };

  const removeSkill = (id: string) => {
    onChange(data.filter((skill) => skill.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="form-section space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Wrench className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Habilidades</h3>
          <p className="text-sm text-muted-foreground">Suas competências técnicas e soft skills</p>
        </div>
      </div>

      {/* Add new skill */}
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ex: JavaScript, Liderança, Excel..."
            className="input-elegant"
          />
        </div>
        <Select value={newLevel} onValueChange={(v) => setNewLevel(v as Skill["level"])}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Iniciante</SelectItem>
            <SelectItem value="intermediate">Intermediário</SelectItem>
            <SelectItem value="advanced">Avançado</SelectItem>
            <SelectItem value="expert">Especialista</SelectItem>
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="outline"
          onClick={addSkill}
          disabled={!newSkill.trim()}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Skills list */}
      <AnimatePresence mode="popLayout">
        {data.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 text-muted-foreground"
          >
            <Wrench className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma habilidade adicionada</p>
            <p className="text-sm">Digite uma habilidade e pressione Enter</p>
          </motion.div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {data.map((skill) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/20"
              >
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="text-xs text-muted-foreground">
                  {levelLabels[skill.level]}
                </span>
                <button
                  type="button"
                  onClick={() => removeSkill(skill.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SkillsForm;
