import React, { useState, useMemo, useRef, useEffect } from 'react';

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode; // Optional custom render function
  className?: string; // Tailwind classes for the column header and cells
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  itemsPerPage?: number; // Optional: default items per page
  onPageChange?: (page: number) => void; // Callback for page change
  onItemsPerPageChange?: (itemsPerPage: number) => void; // Callback for items per page change
  totalItems?: number; // Optional: total items for server-side pagination
  currentPage?: number; // Optional: current page for server-side pagination
  loading?: boolean; // Optional: loading state
  emptyMessage?: string; // Message to display when data is empty
  className?: string; // Tailwind classes for the table container
  tableClassName?: string; // Tailwind classes for the <table> element
  headerClassName?: string; // Tailwind classes for the <thead> element
  bodyClassName?: string; // Tailwind classes for the <tbody> element
  rowClassName?: string | ((item: T, index: number) => string); // Tailwind classes for each <tr>
  cellClassName?: string; // Tailwind classes for each <td>
  showCheckboxes?: boolean; // New prop for showing checkboxes
  selectedRows?: Set<number>; // New prop for selected row IDs
  onRowSelect?: (selectedIds: Set<number>) => void; // New callback for row selection
}

const Table = <T extends object>({
  data,
  columns,
  itemsPerPage: initialItemsPerPage = 10,
  onPageChange,
  onItemsPerPageChange,
  totalItems,
  currentPage: initialCurrentPage = 1,
  loading = false,
  emptyMessage = "No data available",
  className = "",
  tableClassName = "min-w-full divide-y divide-gray-200",
  headerClassName = "bg-gray-50",
  bodyClassName = "bg-white divide-y divide-gray-200",
  rowClassName = "",
  cellClassName = "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900",
  showCheckboxes = false,
  selectedRows = new Set(),
  onRowSelect,
}: TableProps<T>) => {
  const [internalCurrentPage, setInternalCurrentPage] = useState(initialCurrentPage);
  const [internalItemsPerPage, setInternalItemsPerPage] = useState(initialItemsPerPage);

  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  // Determine total items and current page based on props (server-side) or internal state (client-side)
  const effectiveTotalItems = totalItems !== undefined ? totalItems : data.length;
  const effectiveCurrentPage = initialCurrentPage !== undefined ? initialCurrentPage : internalCurrentPage;
  const effectiveItemsPerPage = initialItemsPerPage !== undefined ? initialItemsPerPage : internalItemsPerPage;

  const totalPages = Math.ceil(effectiveTotalItems / effectiveItemsPerPage);

  // Data to display for client-side pagination
  const paginatedData = useMemo(() => {
    if (totalItems !== undefined) {
      // Server-side pagination: assume data is already paginated
      return data;
    } else {
      // Client-side pagination
      const startIndex = (effectiveCurrentPage - 1) * effectiveItemsPerPage;
      const endIndex = startIndex + effectiveItemsPerPage;
      return data.slice(startIndex, endIndex);
    }
  }, [data, effectiveCurrentPage, effectiveItemsPerPage, totalItems]);

  useEffect(() => {
    if (headerCheckboxRef.current) {
      const isAllSelected = paginatedData.length > 0 && selectedRows.size === paginatedData.length;
      const isSomeSelected = selectedRows.size > 0 && selectedRows.size < paginatedData.length;
      headerCheckboxRef.current.indeterminate = isSomeSelected;
      headerCheckboxRef.current.checked = isAllSelected;
    }
  }, [selectedRows, paginatedData]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    if (onPageChange) {
      onPageChange(page);
    } else {
      setInternalCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = Number(e.target.value);
    if (onItemsPerPageChange) {
      onItemsPerPageChange(newItemsPerPage);
    } else {
      setInternalItemsPerPage(newItemsPerPage);
      setInternalCurrentPage(1); // Reset to first page when items per page changes
    }
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onRowSelect) {
      const newSelectedRows = new Set<number>();
      if (event.target.checked) {
        paginatedData.forEach((item: any) => newSelectedRows.add(item.id)); // Assuming 'id' is the unique key
      }
      onRowSelect(newSelectedRows);
    }
  };

  const handleRowSelect = (event: React.ChangeEvent<HTMLInputElement>, itemId: number) => {
    if (onRowSelect) {
      const newSelectedRows = new Set(selectedRows);
      if (event.target.checked) {
        newSelectedRows.add(itemId);
      } else {
        newSelectedRows.delete(itemId);
      }
      onRowSelect(newSelectedRows);
    }
  };

  const renderPagination = () => {
    if (effectiveTotalItems === 0) return null;

    const pageNumbers = [];
    const maxPageButtons = 5; // Max number of page buttons to show
    let startPage = Math.max(1, effectiveCurrentPage - Math.floor(maxPageButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);

    if (endPage - startPage + 1 < maxPageButtons) {
      startPage = Math.max(1, endPage - maxPageButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="flex justify-between items-center mt-4 px-6 py-3 bg-gray-50 border-t border-gray-200">
        {/* Items per page selector */}
        <div className="flex items-center space-x-2">
          <label htmlFor="items-per-page" className="text-sm text-gray-700">Items per page:</label>
          <select
            id="items-per-page"
            value={effectiveItemsPerPage}
            onChange={handleItemsPerPageChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        {/* Page navigation */}
        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
          <button
                        onClick={() => handlePageChange(effectiveCurrentPage - 1)}
            disabled={effectiveCurrentPage === 1}
            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              aria-current={effectiveCurrentPage === page ? 'page' : undefined}
              className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium ${effectiveCurrentPage === page ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(effectiveCurrentPage + 1)}
            disabled={effectiveCurrentPage === totalPages}
            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </nav>

        {/* Page info */}
        <div className="text-sm text-gray-700">
          Showing {effectiveTotalItems > 0 ? (effectiveCurrentPage - 1) * effectiveItemsPerPage + 1 : 0} to {Math.min(effectiveCurrentPage * effectiveItemsPerPage, effectiveTotalItems)} of {effectiveTotalItems} results
        </div>
      </div>
    );
  };

  return (
    <div className={`overflow-x-auto shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg ${className}`}>
      <table className={tableClassName}>
        <thead className={headerClassName}>
          <tr>
            {showCheckboxes && (
              <th scope="col" className="relative px-6 py-3">
                <input
                  type="checkbox"
                  ref={headerCheckboxRef}
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  checked={paginatedData.length > 0 && selectedRows.size === paginatedData.length}
                  onChange={handleSelectAll}
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.className || ''}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={bodyClassName}>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                Loading...
              </td>
            </tr>
          ) : paginatedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            paginatedData.map((item, rowIndex) => (
              <tr key={rowIndex} className={typeof rowClassName === 'function' ? rowClassName(item, rowIndex) : rowClassName}>
                {showCheckboxes && (
                  <td className="relative px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      checked={selectedRows.has((item as any).id)} // Assuming 'id' is the unique key
                      onChange={(e) => handleRowSelect(e, (item as any).id)}
                    />
                  </td>
                )}
                {columns.map((column, colIndex) => (
                  <td key={column.key} className={cellClassName}>
                    {column.render ? column.render(item) : (item as any)[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {renderPagination()}
    </div>
  );
};

export default Table;