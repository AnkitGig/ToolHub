export const categories={
 "pdf-tools": [
  "PDF Tools",
  "Combine PDF documents in your browser."
 ],
 "image-tools": [
  "Image Tools",
  "Resize and compress JPG, PNG and WebP pictures."
 ],
 "government-exam-tools": [
  "Government Exam Tools",
  "Prepare photos and signatures for application forms."
 ],
 "business-tools": [
  "Business Tools",
  "Quick tax sums for invoices and quotes."
 ],
 "student-tools": [
  "Student Tools",
  "Work out marks and percentages."
 ],
 "calculator-tools": [
  "Calculator Tools",
  "Everyday date and number calculators."
 ],
 "developer-tools": [
  "Developer Tools",
  "Format and check data while you code."
 ],
 "seo-tools": [
  "SEO Tools",
  "Write the tags search engines and social apps read."
 ]
} as const;
export type Category=keyof typeof categories;
