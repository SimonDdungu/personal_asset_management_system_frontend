export interface PdfField {
  label: string;
  value: string | number | boolean | null | undefined;
}

export interface PdfSection {
  title: string;
  fields: PdfField[];
}

export interface DownloadRecordAsPdfOptions {
  title: string;
  fileName: string;
  sections: PdfSection[];
}

export const downloadRecordAsPdf = async ({
  title,
  fileName,
  sections,
}: DownloadRecordAsPdfOptions) => {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF();
  const margin = 18;
  const labelWidth = 48;
  const valueX = margin + labelWidth + 8;
  const valueWidth = pdf.internal.pageSize.getWidth() - valueX - margin;
  const pageBottom = pdf.internal.pageSize.getHeight() - margin;
  const rowLineHeight = 5;
  let y = margin;

  const ensureSpace = (height: number) => {
    if (y + height > pageBottom) {
      pdf.addPage();
      y = margin;
    }
  };

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  const titleLines = pdf.splitTextToSize(title, pdf.internal.pageSize.getWidth() - margin * 2);
  ensureSpace(titleLines.length * 9);
  pdf.text(titleLines, margin, y);
  y += titleLines.length * 9 + 3;
  pdf.setDrawColor(210, 210, 210);
  pdf.line(margin, y, pdf.internal.pageSize.getWidth() - margin, y);
  y += 8;

  sections.forEach((section) => {
    ensureSpace(12);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    pdf.text(section.title, margin, y);
    y += 7;

    section.fields.forEach(({ label, value }) => {
      const labelLines = pdf.splitTextToSize(label, labelWidth);
      const valueLines = pdf.splitTextToSize(String(value ?? 'N/A'), valueWidth);
      const rowHeight = Math.max(labelLines.length, valueLines.length) * rowLineHeight;
      ensureSpace(rowHeight + 4);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.text(labelLines, margin, y);
      pdf.setFont('helvetica', 'normal');
      pdf.text(valueLines, valueX, y);
      y += rowHeight + 4;
    });

    y += 3;
  });

  const safeFileName = fileName
    .replace(/\.pdf$/i, '')
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-')
    .trim()
    .replace(/\s+/g, '-');
  pdf.save(`${safeFileName || 'record-details'}.pdf`);
};
