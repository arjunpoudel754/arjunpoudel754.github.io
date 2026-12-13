import { RESUME_PDF_URL } from '../data/portfolioData';

export function downloadResumePdf() {
  const link = document.createElement('a');
  link.href = RESUME_PDF_URL;
  link.download = 'SoeMyint_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
