/**
 * Education, newest first, from the education section of Akshay's LinkedIn
 * profile (shared in December 2026). The wording is tidied; schools, courses
 * and dates are as listed there.
 */
export type School = {
  school: string;
  course: string;
  when: string;
  note: string;
  /** False where Akshay chose not to continue the course. */
  completed: boolean;
};

export const education: School[] = [
  {
    school: "Savitribai Phule Pune University",
    course: "Bachelor of Engineering (B.E.), Computer Engineering",
    when: "2015 – Jun 2019",
    note: "Built an ERP system and a class-schedule app for professors and students, and a tool for analysing result data that cut professors’ hours of manual work to a few seconds.",
    completed: true,
  },
  {
    school: "Indian Institute of Technology (Indian School of Mines), Dhanbad",
    course: "Environmental Engineering",
    when: "2015",
    note: "Left in July 2015 to follow a passion for computers and electronics, applied to universities in Pune and chose Computer Engineering there.",
    completed: false,
  },
];
