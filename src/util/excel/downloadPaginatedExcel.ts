import type { PaginatedResponse } from '@/src/interfaces/pagination/pagination-response';

type ExcelCellValue = string | number | boolean | Date | null | undefined;

export interface ExcelExportColumn<T> {
  header: string;
  getValue: (record: T) => ExcelCellValue;
  width?: number;
}

export interface DownloadPaginatedExcelOptions<T> {
  title: string;
  sheetName: string;
  fileName: string;
  pageSize: number;
  columns: ExcelExportColumn<T>[];
  fetchPage: (page: number, size: number) => Promise<PaginatedResponse<T>>;
}

export const downloadPaginatedExcel = async <T,>({
  title,
  sheetName,
  fileName,
  pageSize,
  columns,
  fetchPage,
}: DownloadPaginatedExcelOptions<T>) => {
  if (columns.length === 0) {
    throw new Error('Excel export requires at least one column.');
  }

  const firstPage = await fetchPage(0, pageSize);
  const records = [...firstPage.content];

  for (let page = 1; page < firstPage.totalPages; page += 1) {
    const response = await fetchPage(page, firstPage.size);
    records.push(...response.content);
  }

  const { default: ExcelJS } = await import('exceljs');
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  worksheet.addRow([title]);
  worksheet.mergeCells(1, 1, 1, columns.length);
  worksheet.getCell(1, 1).font = { bold: true, size: 16 };
  worksheet.getCell(1, 1).alignment = { horizontal: 'center' };
  worksheet.addRow(columns.map(({ header }) => header));

  const headerRow = worksheet.getRow(2);
  headerRow.font = { bold: true };
  headerRow.alignment = { horizontal: 'center' };
  worksheet.autoFilter = {
    from: { row: 2, column: 1 },
    to: { row: 2, column: columns.length },
  };
  worksheet.views = [{ state: 'frozen', ySplit: 2 }];

  columns.forEach(({ width }, index) => {
    if (width) worksheet.getColumn(index + 1).width = width;
  });

  records.forEach((record) => {
    worksheet.addRow(columns.map(({ getValue }) => getValue(record) ?? ''));
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const file = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName.endsWith('.xlsx') ? fileName : `${fileName}.xlsx`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
};
