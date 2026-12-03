export const DEMO_PASSWORD = "demo123";
export const demoUsers = [
  { id: "admin-1", name: "Jordan Ellis", email: "admin@university.edu", password: DEMO_PASSWORD, role: "admin", department: "Administration" },
  { id: "teacher-1", name: "Dr. Sarah Bennett", email: "teacher@university.edu", password: DEMO_PASSWORD, role: "teacher", department: "Computer Science" },
  { id: "student-1", name: "Danish Lama", email: "student@university.edu", password: DEMO_PASSWORD, role: "student", department: "Computer Science", semester: "Semester 5", studentId: "NU2024CS0186" },
];
export const roleLabels = { admin: "Admin", teacher: "Teacher", student: "Student" };
export const dashboardPaths = { admin: "/dashboard/admin", teacher: "/dashboard/teacher", student: "/dashboard/student" };
