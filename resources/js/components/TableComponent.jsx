import React from 'react';

const TableComponent = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Sample Table</h2>
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Header 1</th>
            <th className="py-2 px-4 border-b">Header 2</th>
            <th className="py-2 px-4 border-b">Header 3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-2 px-4 border-b">Data 1A</td>
            <td className="py-2 px-4 border-b">Data 1B</td>
            <td className="py-2 px-4 border-b">Data 1C</td>
          </tr>
          <tr>
            <td className="py-2 px-4 border-b">Data 2A</td>
            <td className="py-2 px-4 border-b">Data 2B</td>
            <td className="py-2 px-4 border-b">Data 2C</td>
          </tr>
          <tr>
            <td className="py-2 px-4 border-b">Data 3A</td>
            <td className="py-2 px-4 border-b">Data 3B</td>
            <td className="py-2 px-4 border-b">Data 3C</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TableComponent;
