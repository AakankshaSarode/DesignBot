import { AdminManagement } from "@/components/AdminManagement";

//todo: remove mock functionality
const mockAdmins = [
  { id: "1", username: "john_admin", email: "john@bookstock.com", role: "Super Admin" },
  { id: "2", username: "sarah_manager", email: "sarah@bookstock.com", role: "Admin" },
  { id: "3", username: "mike_staff", email: "mike@bookstock.com", role: "Admin" },
];

export default function AdminPage() {
  return (
    <AdminManagement
      admins={mockAdmins}
      onAddAdmin={(admin) => console.log("Add admin:", admin)}
      onRemoveAdmin={(id) => console.log("Remove admin:", id)}
    />
  );
}
