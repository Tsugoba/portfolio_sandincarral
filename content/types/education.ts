export type EducationContent = {
  title: string;
  studies: { period: string; name: string }[];
  certifications: { label: string; name: string }[];
  courses: { label: string; name: string }[];
};
