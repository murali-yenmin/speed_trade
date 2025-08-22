import React, { useState } from 'react';
import Table from '../components/table/Table'; // Import the Table component

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  member?: string;
}

const DUMMY_USERS: User[] = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Admin', member: '34' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'User', member: '28' },
  { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', role: 'User', member: '45' },
  { id: 4, name: 'Alice Brown', email: 'alice.brown@example.com', role: 'Admin', member: '22' },
  { id: 5, name: 'Bob White', email: 'bob.white@example.com', role: 'User', member: '19' },
  { id: 6, name: 'Charlie Green', email: 'charlie.green@example.com', role: 'User', member: '31' },
  { id: 7, name: 'Diana Prince', email: 'diana.prince@example.com', role: 'Admin', member: '40' },
  { id: 8, name: 'Eve Black', email: 'eve.black@example.com', role: 'User', member: '29' },
  { id: 9, name: 'Frank Red', email: 'frank.red@example.com', role: 'User', member: '36' },
  { id: 10, name: 'Grace Blue', email: 'grace.blue@example.com', role: 'Admin', member: '50' },
  { id: 11, name: 'Harry Potter', email: 'harry.potter@example.com', role: 'User', member: '33' },
  { id: 12, name: 'Hermione Granger', email: 'hermione.granger@example.com', role: 'User', member: '29' },
  { id: 13, name: 'Ron Weasley', email: 'ron.weasley@example.com', role: 'User', member: '25' },
  { id: 14, name: 'Albus Dumbledore', email: 'albus.dumbledore@example.com', role: 'Admin', member: '40' },
  { id: 15, name: 'Severus Snape', email: 'severus.snape@example.com', role: 'User', member: '30' },
];

const Users: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
    { key: 'member', header: 'Member Since' },
    {
      key: 'actions',
      header: 'Actions',
      render: (user: User) => (
        <div className="flex space-x-2">
          <button className="text-indigo-600 hover:text-indigo-900">Edit</button>
          <button className="text-red-600 hover:text-red-900">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Users Management</h1>
      <Table<User>
        data={DUMMY_USERS}
        columns={columns}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalItems={DUMMY_USERS.length}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
        loading={false}
        emptyMessage="No users found."
        showCheckboxes={true}
        selectedRows={selectedRows}
        onRowSelect={setSelectedRows}
      />
      
    </div>
  );
};

export default Users;