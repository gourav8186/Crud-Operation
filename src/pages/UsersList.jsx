import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { confirmDialog } from "primereact/confirmdialog";
export default function UsersList({ toast }) {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      console.log("Fetched users:", response);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    confirmDialog({
      message: "Are you sure you want to delete this user?",
      header: "Confirmation",
      icon: "pi pi-exclamation-triangle",
      accept: async () => {
        await api.delete(`/users/${id}`);
        toast.current.show({
          severity: "success",
          summary: "Deleted",
          detail: "User deleted successfully",
          life: 3000,
        });
        fetchUsers();
      },
    });
  };

  const actionTemplate = (rowData) => (
    <>
      <Button
        icon="pi pi-pencil"
        className="p-button-success mr-2"
        onClick={() => navigate(`/edit/${rowData.id}`)}
      />
      <Button
        icon="pi pi-trash"
        className="p-button-danger"
        onClick={() => deleteUser(rowData.id)}
      />
    </>
  );

  return (
    <div>
      <div className="flex align-items-center justify-content-between mb-2">
        <h2>Users List</h2>
        <Button
          label="Add User"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={() => navigate("/add")}
        />
      </div>
      <DataTable
        value={users}
        showGridlines
        stripedRows
        paginator
        rows={3}
        filterDisplay="row"
      >
        <Column
          field="name"
          header="Name"
          filter
          sortable
          filterPlaceholder="Search by Name"
        ></Column>
        <Column
          field="username"
          header="Username"
          filter
          sortable
          filterPlaceholder="Search by User name"
        ></Column>
        <Column
          field="email"
          header="Email"
          filter
          sortable
          filterPlaceholder="Search by Email"
        ></Column>
        <Column
          field="age"
          header="Age"
          filter
          sortable
          filterPlaceholder="Search by Age"
        ></Column>
        <Column
          header="Action"
          style={{ width: "13%" }}
          body={(rowData) => actionTemplate(rowData)}
        ></Column>
      </DataTable>
    </div>
  );
}
