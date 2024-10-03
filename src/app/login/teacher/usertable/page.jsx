// // "use client"; // Ensure client-side rendering

// // import React from 'react';
// // import { useTable, useSortBy } from 'react-table';

// // // Table component definition
// // const AdvancedTable = ({ columns, data }) => {
// //   // React Table hook setup
// //   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
// //     useTable(
// //       {
// //         columns,
// //         data,
// //         initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
// //       },
// //       useSortBy // Hook to handle sorting
// //     );

// //   return (
// //     <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
// //       <thead>
// //         {headerGroups.map((headerGroup) => (
// //           <tr {...headerGroup.getHeaderGroupProps()}>
// //             {headerGroup.headers.map((column) => (
// //               <th {...column.getHeaderProps(column.getSortByToggleProps())} style={{ padding: '10px' }}>
// //                 {column.render('Header')}
// //                 <span>
// //                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''} {/* Default visible for sortable columns */}
// //                 </span>
// //               </th>
// //             ))}
// //           </tr>
// //         ))}
// //       </thead>
// //       <tbody {...getTableBodyProps()}>
// //         {rows.map((row) => {
// //           prepareRow(row); // Prepares row with necessary props
// //           return (
// //             <tr {...row.getRowProps()}>
// //               {row.cells.map((cell) => (
// //                 <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }}>
// //                   {cell.render('Cell')}
// //                 </td>
// //               ))}
// //             </tr>
// //           );
// //         })}
// //       </tbody>
// //     </table>
// //   );
// // };

// // // Data and columns setup
// // const columns = [
// //   { Header: 'ID', accessor: 'id' }, // Sorting enabled
// //   { Header: 'Name', accessor: 'name', disableSortBy: true }, // Sorting disabled
// //   { Header: 'Age', accessor: 'age' }, // Sorting enabled
// // ];

// // const data = [
// //   { id: 1, name: 'John', age: 28 },
// //   { id: 2, name: 'Jane', age: 22 },
// //   { id: 3, name: 'Doe', age: 32 },
// // ];

// // // Main Page Component
// // const HomePage = () => {
// //   return (
// //     <div>
// //       <h1>Advanced Table</h1>
// //       <AdvancedTable columns={columns} data={data} />
// //     </div>
// //   );
// // };

// // export default HomePage;
// "use client"
// import React from 'react';
// import { useTable, useSortBy } from 'react-table';

// // Table component definition
// const AdvancedTable = ({ columns, data }) => {
//   // React Table hook setup
//   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//     useTable(
//       {
//         columns,
//         data,
//         initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
//       },
//       useSortBy // Hook to handle sorting
//     );

//   return (
//     <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
//       <thead>
//         {headerGroups.map((headerGroup) => (
//           <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
//             {headerGroup.headers.map((column) => (
//               <th
//                 {...column.getHeaderProps(column.getSortByToggleProps())}
//                 style={{ padding: '10px' }}
//                 key={column.id}
//               >
//                 {column.render('Header')}
//                 <span>
//                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''} {/* Default visible for sortable columns */}
//                 </span>
//               </th>
//             ))}
//           </tr>
//         ))}
//       </thead>
//       <tbody {...getTableBodyProps()}>
//         {rows.map((row) => {
//           prepareRow(row); // Prepares row with necessary props
//           return (
//             <tr {...row.getRowProps()} key={row.id}>
//               {row.cells.map((cell) => (
//                 <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }} key={cell.column.id}>
//                   {cell.render('Cell')}
//                 </td>
//               ))}
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// };

// // Data and columns setup
// const columns = [
//   { Header: 'ID', accessor: 'id' }, // Sorting enabled
//   { Header: 'Name', accessor: 'name', disableSortBy: true }, // Sorting disabled
//   { Header: 'Age', accessor: 'age' }, // Sorting enabled
// ];

// const data = [
//   { id: 1, name: 'John', age: 28 },
//   { id: 2, name: 'Jane', age: 22 },
//   { id: 3, name: 'Doe', age: 32 },
// ];

// // Main Page Component
// const HomePage = () => {
//   return (
//     <div>
//       <h1>Advanced Table</h1>
//       <AdvancedTable columns={columns} data={data} />
//     </div>
//   );
// };

// export default HomePage;

"use client"
// import React from 'react';
// import { useTable, useSortBy, useFilters } from 'react-table';

// // Default UI for filtering
// const DefaultColumnFilter = ({ column: { filterValue, preFilteredRows, setFilter } }) => {
//   return (
//     <input
//       value={filterValue || ''}
//       onChange={e => setFilter(e.target.value || undefined)}
//       placeholder={`Search...`}
//     />
//   );
// };

// // Table component definition
// const AdvancedTable = ({ columns, data }) => {
//   // React Table hook setup
//   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//     useTable(
//       {
//         columns,
//         data,
//         initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
//       },
//       useFilters,  // Hook to handle filtering
//       useSortBy    // Hook to handle sorting
//     );

//   return (
//     <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
//       <thead>
//         {headerGroups.map((headerGroup) => (
//           <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
//             {headerGroup.headers.map((column) => (
//               <th
//                 {...column.getHeaderProps(column.getSortByToggleProps())}
//                 style={{ padding: '10px' }}
//                 key={column.id}
//               >
//                 {column.render('Header')}
//                 <span>
//                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''} {/* Default visible for sortable columns */}
//                 </span>
//                 {/* Add column filter */}
//                 {column.canFilter ? column.render('Filter') : null}
//               </th>
//             ))}
//           </tr>
//         ))}
//       </thead>
//       <tbody {...getTableBodyProps()}>
//         {rows.map((row) => {
//           prepareRow(row); // Prepares row with necessary props
//           return (
//             <tr {...row.getRowProps()} key={row.id}>
//               {row.cells.map((cell) => (
//                 <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }} key={cell.column.id}>
//                   {cell.render('Cell')}
//                 </td>
//               ))}
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// };

// // Data and columns setup
// const columns = [
//   {
//     Header: 'ID',
//     accessor: 'id',
//     Filter: DefaultColumnFilter // Adding filter for this column
//   },
//   {
//     Header: 'Name',
//     accessor: 'name',
//     disableSortBy: true,
//     Filter: DefaultColumnFilter // Adding filter for this column
//   },
//   {
//     Header: 'Age',
//     accessor: 'age',
//     Filter: DefaultColumnFilter // Adding filter for this column
//   },
// ];

// const data = [
//   { id: 1, name: 'John', age: 28 },
//   { id: 2, name: 'Jane', age: 22 },
//   { id: 3, name: 'Doe', age: 32 },
// ];

// // Main Page Component
// const HomePage = () => {
//   return (
//     <div>
//       <h1>Advanced Table</h1>
//       <AdvancedTable columns={columns} data={data} />
//     </div>
//   );
// };

// export default HomePage;

// import React, { useState } from 'react';
// import { useTable, useSortBy, useFilters } from 'react-table';

// // Default UI for filtering
// const DefaultColumnFilter = ({ column: { filterValue, setFilter } }) => {
//   return (
//     <input
//       value={filterValue || ''}
//       onChange={e => setFilter(e.target.value || undefined)}
//       placeholder={`Search...`}
//     />
//   );
// };

// // Table component definition
// const AdvancedTable = ({ columns, data }) => {
//   // React Table hook setup
//   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//     useTable(
//       {
//         columns,
//         data,
//         initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
//       },
//       useFilters,  // Hook to handle filtering
//       useSortBy    // Hook to handle sorting
//     );

//   return (
//     <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
//       <thead>
//         {headerGroups.map((headerGroup) => (
//           <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
//             {headerGroup.headers.map((column) => (
//               <th
//                 {...column.getHeaderProps(column.getSortByToggleProps())}
//                 style={{ padding: '10px' }}
//                 key={column.id}
//               >
//                 {column.render('Header')}
//                 <span>
//                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''} {/* Default visible for sortable columns */}
//                 </span>
//               </th>
//             ))}
//           </tr>
//         ))}
//       </thead>
//       <tbody {...getTableBodyProps()}>
//         {rows.map((row) => {
//           prepareRow(row); // Prepares row with necessary props
//           return (
//             <tr {...row.getRowProps()} key={row.id}>
//               {row.cells.map((cell) => (
//                 <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }} key={cell.column.id}>
//                   {cell.render('Cell')}
//                 </td>
//               ))}
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// };

// // Main Page Component
// const HomePage = () => {
//   const [filter, setFilter] = useState('');

//   // Data and columns setup
//   const columns = [
//     {
//       Header: 'ID',
//       accessor: 'id',
//       Filter: DefaultColumnFilter // Filter is managed outside
//     },
//     {
//       Header: 'Name',
//       accessor: 'name',
//       disableSortBy: true,
//       Filter: DefaultColumnFilter // Filter is managed outside
//     },
//     {
//       Header: 'Age',
//       accessor: 'age',
//       Filter: DefaultColumnFilter // Filter is managed outside
//     },
//   ];

//   const data = [
//     { id: 1, name: 'John', age: 28 },
//     { id: 2, name: 'Jane', age: 22 },
//     { id: 3, name: 'Doe', age: 32 },
//   ];

//   // Apply filter to data
//   const filteredData = data.filter(item =>
//     item.id.toString().includes(filter) ||
//     item.name.toLowerCase().includes(filter.toLowerCase()) ||
//     item.age.toString().includes(filter)
//   );

//   return (
//     <div>
//       <h1>Advanced Table</h1>
//       {/* Filter Input Outside the Table */}
//       <input
//         value={filter}
//         onChange={e => setFilter(e.target.value)}
//         placeholder="Filter by ID, Name, or Age"
//         style={{ marginBottom: '10px', padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
//       />
//       <AdvancedTable columns={columns} data={filteredData} />
//     </div>
//   );
// };

// export default HomePage;

// import React, { useState } from 'react';
// import { useTable, useSortBy } from 'react-table';

// // Default UI for ID filtering
// const IdFilter = ({ filterValue, setFilter }) => {
//   return (
//     <input
//       value={filterValue || ''}
//       onChange={e => setFilter(e.target.value || undefined)}
//       placeholder={`Filter by ID...`}
//     />
//   );
// };

// // Table component definition
// const AdvancedTable = ({ columns, data }) => {
//   // React Table hook setup
//   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//     useTable(
//       {
//         columns,
//         data,
//         initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
//       },
//       useSortBy    // Hook to handle sorting
//     );

//   return (
//     <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
//       <thead>
//         {headerGroups.map((headerGroup) => (
//           <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
//             {headerGroup.headers.map((column) => (
//               <th
//                 {...column.getHeaderProps(column.getSortByToggleProps())}
//                 style={{ padding: '10px' }}
//                 key={column.id}
//               >
//                 {column.render('Header')}
//                 <span>
//                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''} {/* Default visible for sortable columns */}
//                 </span>
//                 {/* Add column filter */}
//                 {column.canFilter ? column.render('Filter') : null}
//               </th>
//             ))}
//           </tr>
//         ))}
//       </thead>
//       <tbody {...getTableBodyProps()}>
//         {rows.map((row) => {
//           prepareRow(row); // Prepares row with necessary props
//           return (
//             <tr {...row.getRowProps()} key={row.id}>
//               {row.cells.map((cell) => (
//                 <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }} key={cell.column.id}>
//                   {cell.render('Cell')}
//                 </td>
//               ))}
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// };

// // Main Page Component
// const HomePage = () => {
//   const [filter, setFilter] = useState('');

//   // Data and columns setup
//   const columns = [
//     {
//       Header: 'ID',
//       accessor: 'id',
//       Filter: IdFilter, // Add filter for ID column
//     },
//     {
//       Header: 'Name',
//       accessor: 'name',
//       disableSortBy: true,
//     },
//     {
//       Header: 'Age',
//       accessor: 'age',
//     },
//   ];

//   const data = [
//     { id: 1, name: 'John', age: 28 },
//     { id: 2, name: 'Jane', age: 22 },
//     { id: 3, name: 'Doe', age: 32 },
//   ];

//   // Apply filter to ID column only
//   const filteredData = data.filter(item => item.id.toString().includes(filter));

//   return (
//     <div>
//       <h1>Advanced Table</h1>
//       {/* Filter Input Outside the Table */}
//       <input
//         value={filter}
//         onChange={e => setFilter(e.target.value)}
//         placeholder="Filter by ID"
//         style={{ marginBottom: '10px', padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
//       />
//       <AdvancedTable columns={columns} data={filteredData} />
//     </div>
//   );
// };

// export default HomePage;


import React, { useState } from 'react';
import { useTable, useSortBy } from 'react-table';

// Filter for ID column
const IdFilter = ({ filterValue, setFilter }) => (
  <input
    value={filterValue || ''}
    onChange={e => setFilter(e.target.value || undefined)}
    placeholder={`Filter by ID...`}
  />
);

// Filter for Name column
const NameFilter = ({ filterValue, setFilter }) => (
  <input
    value={filterValue || ''}
    onChange={e => setFilter(e.target.value || undefined)}
    placeholder={`Filter by Name...`}
  />
);

// Table component definition
const AdvancedTable = ({ columns, data }) => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data,
        initialState: { sortBy: [{ id: 'id', desc: false }] }, // Pre-sort by 'id' column ascending
      },
      useSortBy // Hook to handle sorting
    );

  return (
    <table {...getTableProps()} style={{ border: 'solid 1px black', width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
            {headerGroup.headers.map((column) => (
              <th
                {...column.getHeaderProps(column.getSortByToggleProps())}
                style={{ padding: '10px' }}
                key={column.id}
              >
                {column.render('Header')}
                <span>
                  {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : column.id === 'id' || column.id === 'age' ? ' 🔼' : ''}
                </span>
                {column.canFilter ? column.render('Filter') : null}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {rows.map((row) => {
          prepareRow(row);
          return (
            <tr {...row.getRowProps()} key={row.id}>
              {row.cells.map((cell) => (
                <td {...cell.getCellProps()} style={{ padding: '10px', border: 'solid 1px gray' }} key={cell.column.id}>
                  {cell.render('Cell')}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

// Main Page Component
const HomePage = () => {
  const [idFilter, setIdFilter] = useState('');
  const [nameFilter, setNameFilter] = useState('');

  // Data and columns setup
  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      Filter: IdFilter, // Add filter for ID column
    },
    {
      Header: 'Name',
      accessor: 'name',
      Filter: NameFilter, // Add filter for Name column
    },
    {
      Header: 'Age',
      accessor: 'age',
    },
  ];

  const data = [
    { id: 1, name: 'John', age: 28 },
    { id: 2, name: 'Jane', age: 22 },
    { id: 3, name: 'Doe', age: 32 },
    { id: 1, name: 'John', age: 28 },
    { id: 2, name: 'Jane', age: 22 },
    { id: 3, name: 'Doe', age: 32 },
    { id: 1, name: 'John', age: 28 },
    { id: 2, name: 'Jane', age: 22 },
    { id: 3, name: 'Doe', age: 32 },
    { id: 1, name: 'John', age: 28 },
    { id: 2, name: 'Jane', age: 22 },
    { id: 3, name: 'Doe', age: 32 },
  ];

  // Apply filters to data
  const filteredData = data.filter(item =>
    item.id.toString().includes(idFilter) &&
    item.name.toLowerCase().includes(nameFilter.toLowerCase())
  );

  return (
    <div>
      <h1>Advanced Table</h1>
      {/* Filter Input for ID */}
      <input
        value={idFilter}
        onChange={e => setIdFilter(e.target.value)}
        placeholder="Filter by ID"
        style={{ marginBottom: '10px', padding: '5px', borderRadius: '4px', border: '1px solid #ccc', display: 'block' }}
      />
      {/* Filter Input for Name */}
      <input
        value={nameFilter}
        onChange={e => setNameFilter(e.target.value)}
        placeholder="Filter by Name"
        style={{ marginBottom: '10px', padding: '5px', borderRadius: '4px', border: '1px solid #ccc', display: 'block' }}
      />
      <AdvancedTable columns={columns} data={filteredData} />
    </div>
  );
};

export default HomePage;
