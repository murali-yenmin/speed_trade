The filtering functionality in the Table component allows users to narrow down the displayed data based on various criteria. Here's how it works:

  1. Filter Components and Props:
   * The entire filter section (including search, date filter, and the main filter component) is controlled by the filterSection prop.
   * The main Filter component is displayed if filterOption is true. It receives filtersData (derived from filterList), its active state, a function to set its active state, and a
     handleExport callback.
   * The filterList prop is crucial; it's an array of FilterItem objects, each defining a filter option with its name, label, fieldName, operation, and value.
   * A DateRangeInput component is optionally included (controlled by isDateFilter) for date-based filtering, using daterange and setDateRange props.
   * customFilter allows for the injection of any custom React component for additional filtering needs.

  2. Search Functionality:
   * The search input is enabled if the `searchable` prop is true.
   * When a user types in the search input, the `onChange` event updates the `searchValue` state and triggers the `debouncedSearch` function.
   * `debouncedSearch` is a memoized function that delays the execution of the search logic by 500 milliseconds, preventing excessive API calls while the user is typing.
   * If the search value is empty, it clears the `searchValue` state and removes any search-related queries from the `filter.query` array, preserving other filters.
   * If there's a search value, it constructs a `searchQuery` array based on the `searchableFields` prop. Each field in `searchableFields` will have a query created with the specified `operation` (defaulting to '%