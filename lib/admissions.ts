/** The application steps shown on the home and Admissions pages. A proposal until Nova 782 Campus confirms it. */
export const admissionSteps: { title: string; text: string; link?: [string, string] }[] = [
  { title: "Explore programs", text: "Choose a subject and level. You can filter by what you have already completed.", link: ["Browse programs", "/programs"] },
  { title: "Check the requirements", text: "Read the entry requirements on the course page, including any foundation course or age condition.", link: ["Compare requirements", "/admissions#requirements"] },
  { title: "Contact admissions", text: "Send an enquiry, telephone or visit. Ask about fees, the next intake, study mode and the awarding body.", link: ["Contact admissions", "/contact"] },
  { title: "Submit your application", text: "Admissions will tell you how to apply and which documents to bring. There is no online application portal on this website." },
  { title: "Application review", text: "The campus checks your qualifications against the requirements and tells you the outcome." },
  { title: "Enrol", text: "If you are accepted, complete enrolment and payment as admissions directs." },
];
