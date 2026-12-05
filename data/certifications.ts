export type Certification = {
  slug: string;
  title: string;
  issuer: string;
  // What kind of credential it is, shown as a small tag on the card.
  kind: string;
  // Public verification page. The whole card links here.
  url: string;
  // Topic photo from Unsplash (free license), not the certificate itself.
  image: { id: string; alt: string; credit: string };
};

// Strongest first. Every url was opened and checked against the learner name.
export const certifications: Certification[] = [
  {
    slug: "ibm-full-stack",
    title: "IBM Full Stack Software Developer",
    issuer: "IBM, Coursera",
    kind: "Professional Certificate · 15 courses",
    url: "https://coursera.org/verify/professional-cert/I8HV27MVVBCO",
    image: { id: "photo-1558494949-ef010cbdcc31", alt: "Network cables plugged into a server switch", credit: "Unsplash" },
  },
  {
    slug: "ai-engineer-core-track",
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    issuer: "Udemy",
    kind: "Course",
    url: "https://www.udemy.com/certificate/UC-9bce604a-9994-4ba4-b442-e830d3d84731/",
    image: { id: "photo-1677442135703-1787eea5ce01", alt: "Circuit board pattern shaped like a brain", credit: "Unsplash" },
  },
  {
    slug: "google-ai-essentials",
    title: "Google AI Essentials",
    issuer: "Google, Coursera",
    kind: "Specialization · 5 courses",
    url: "https://coursera.org/verify/specialization/JZKHIUO6VXN2",
    image: { id: "photo-1644088379091-d574269d422f", alt: "Abstract network of connected points and lines", credit: "Unsplash" },
  },
  {
    slug: "google-prompting-essentials",
    title: "Google Prompting Essentials",
    issuer: "Google, Coursera",
    kind: "Specialization · 4 courses",
    url: "https://coursera.org/verify/specialization/DRSCYQTLEQC2",
    image: { id: "photo-1486312338219-ce68d2c6f44d", alt: "Hands typing on a laptop keyboard", credit: "Unsplash" },
  },
  {
    slug: "genai-software-dev",
    title: "Generative AI in Software Development",
    issuer: "Amazon, Coursera",
    kind: "Course",
    url: "https://coursera.org/verify/ACMRYCDRAJA4",
    image: { id: "photo-1607799279861-4dd421887fb3", alt: "Laptop screen showing source code", credit: "Unsplash" },
  },
  {
    slug: "advanced-algorithms",
    title: "Advanced Algorithms and Complexity",
    issuer: "UC San Diego, Coursera",
    kind: "Course",
    url: "https://coursera.org/verify/0DF8N4WOGJM9",
    image: { id: "photo-1509228468518-180dd4864904", alt: "A system of linear equations printed on paper", credit: "Unsplash" },
  },
  {
    slug: "capm",
    title: "Certified Associate in Project Management (CAPM) Specialization",
    issuer: "Packt, Coursera",
    kind: "Specialization · 3 courses",
    url: "https://coursera.org/verify/specialization/O7RXRBNV8A3Y",
    image: { id: "photo-1512758017271-d7b84c2113f1", alt: "Planning board covered in sticky notes", credit: "Unsplash" },
  },
  {
    slug: "javascript-course",
    title: "The Complete JavaScript Course 2025: From Zero to Expert",
    issuer: "Udemy",
    kind: "Course",
    url: "https://www.udemy.com/certificate/UC-bcf3704a-970d-4f47-843f-0704ecfbb8c9/",
    image: { id: "photo-1627398242454-45a1465c2479", alt: "JavaScript code on a dark screen", credit: "Unsplash" },
  },
];

export function certImageSrc(id: string, width = 640) {
  const height = Math.round(width * 0.625);
  return `https://images.unsplash.com/${id}?w=${width}&h=${height}&fit=crop&q=70&auto=format`;
}
