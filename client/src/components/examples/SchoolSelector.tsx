import { useState } from "react";
import { SchoolSelector } from "../SchoolSelector";

const mockSchools = [
  { id: "1", name: "Greenfield High School" },
  { id: "2", name: "Riverside Academy" },
  { id: "3", name: "Oakwood Primary" },
  { id: "4", name: "Summit International" },
  { id: "5", name: "Heritage School" },
];

export default function SchoolSelectorExample() {
  const [selected, setSelected] = useState("1");

  return (
    <div className="p-4">
      <SchoolSelector
        schools={mockSchools}
        selectedSchool={selected}
        onSchoolChange={setSelected}
      />
    </div>
  );
}
