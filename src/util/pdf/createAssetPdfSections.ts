import { formatDateTime } from '@/src/util/date_time/formatDateTime';
import { PdfSection } from './downloadRecordAsPdf';

interface AssetPdfRecord {
  assetCategory?: string | null;
  currency?: string | null;
  currentValue?: number | null;
  currentValueUpdatedAt?: string | null;
  description?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export const createAssetPdfSections = (
  record: AssetPdfRecord,
  detailSections: PdfSection[] = [],
): PdfSection[] => [
  {
    title: 'Asset information',
    fields: [
      { label: 'Category', value: record.assetCategory ?? 'N/A' },
      {
        label: 'Current value',
        value: record.currentValue == null
          ? 'N/A'
          : `${record.currency ?? ''} ${record.currentValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}`.trim(),
      },
      {
        label: 'Value last updated',
        value: record.currentValueUpdatedAt ? formatDateTime(record.currentValueUpdatedAt) : 'No data',
      },
    ],
  },
  ...detailSections,
  {
    title: 'Record details',
    fields: [
      { label: 'Description', value: record.description ?? 'No description available' },
      { label: 'Created on', value: record.createdAt ? formatDateTime(record.createdAt) : 'No data' },
      { label: 'Updated on', value: record.updatedAt ? formatDateTime(record.updatedAt) : 'No data' },
    ],
  },
];
