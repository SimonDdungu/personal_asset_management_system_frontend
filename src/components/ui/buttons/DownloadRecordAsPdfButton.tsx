"use client"

import RedButton from '@/src/components/ui/buttons/RedButton';
import { downloadRecordAsPdf, PdfSection } from '@/src/util/pdf/downloadRecordAsPdf';
import { FileDown } from 'lucide-react';
import { useState } from 'react';

interface DownloadRecordAsPdfButtonProps {
  title: string;
  sections: PdfSection[];
  disabled?: boolean;
}

const DownloadRecordAsPdfButton = ({
  title,
  sections,
  disabled = false,
}: DownloadRecordAsPdfButtonProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadRecordAsPdf({ title, fileName: title, sections });
    } catch (error) {
      console.error(`Failed to download ${title} details as PDF.`, error);
      window.alert(`Unable to download ${title} details. Please try again.`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <RedButton
      label={isDownloading ? 'Preparing PDF...' : 'Download as PDF'}
      icon={FileDown}
      onClick={handleDownload}
      disabled={disabled || isDownloading}
      button
    />
  );
};

export default DownloadRecordAsPdfButton;
