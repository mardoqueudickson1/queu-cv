import { PersonalInfo } from "@/types/cv";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

const PersonalInfoForm = ({ data, onChange }: PersonalInfoFormProps) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="form-section space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <User className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Informações Pessoais</h3>
          <p className="text-sm text-muted-foreground">Seus dados de contato</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="fullName">Nome Completo</Label>
          <div className="relative mt-1.5">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="fullName"
              value={data.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="João da Silva"
              className="pl-10 input-elegant"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email">E-mail</Label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="joao@email.com"
              className="pl-10 input-elegant"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="phone">Telefone</Label>
          <div className="relative mt-1.5">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="phone"
              value={data.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+244 999 999 999"
              className="pl-10 input-elegant"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="location">Localização</Label>
          <div className="relative mt-1.5">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="location"
              value={data.location}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="Cazenga, Luanda"
              className="pl-10 input-elegant"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="linkedin">LinkedIn (opcional)</Label>
          <div className="relative mt-1.5">
            <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="linkedin"
              value={data.linkedin || ""}
              onChange={(e) => handleChange("linkedin", e.target.value)}
              placeholder="linkedin.com/in/joaosilva"
              className="pl-10 input-elegant"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="summary">Resumo Profissional</Label>
          <Textarea
            id="summary"
            value={data.summary}
            onChange={(e) => handleChange("summary", e.target.value)}
            placeholder="Descreva brevemente sua experiência, habilidades e objetivos profissionais..."
            className="mt-1.5 min-h-[120px] input-elegant resize-none"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
