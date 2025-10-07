import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { School } from "lucide-react";

interface SchoolSelectorProps {
  schools: Array<{ id: string; name: string }>;
  selectedSchool: string;
  onSchoolChange: (schoolId: string) => void;
}

export function SchoolSelector({ schools, selectedSchool, onSchoolChange }: SchoolSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <School className="h-4 w-4 text-muted-foreground" />
      <Select value={selectedSchool} onValueChange={onSchoolChange}>
        <SelectTrigger className="w-[240px]" data-testid="select-school">
          <SelectValue placeholder="Select a school" />
        </SelectTrigger>
        <SelectContent>
          {schools.map((school) => (
            <SelectItem key={school.id} value={school.id}>
              {school.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
