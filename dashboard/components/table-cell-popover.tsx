'use client';

import { ReactNode } from 'react';

type TableCellPopoverProps = {
  readonly children: ReactNode;
  readonly fullText: string;
};

/**
 * Truncates table cell content and shows the full value on hover or focus.
 */
export function TableCellPopover({ children, fullText }: TableCellPopoverProps) {
  const normalized: string = fullText.trim();
  if (normalized === '' || normalized === '-') {
    return <span className="table-cell-value-plain">{children}</span>;
  }
  return (
    <span className="table-cell-popover" tabIndex={0}>
      <span className="table-cell-popover-line">{children}</span>
      <span className="table-cell-popover-card" role="tooltip">
        {fullText}
      </span>
    </span>
  );
}
