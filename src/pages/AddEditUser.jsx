import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import userSchema from "../validation/userSchema";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useState } from "react";
export default function AddEditUser({ toast }) {
  const [loading, setLoading] = useState(false);
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      await delay(800);
      if (id) {
        await api.put(`/users/${id}`, data);
        toast.current.show({
          severity: "success",
          summary: "Updated",
          detail: "User updated successfully",
          life: 3000,
        });
      } else {
        await api.post("/users", data);
        toast.current.show({
          severity: "success",
          summary: "Added",
          detail: "User added successfully",
          life: 3000,
        });
      }

      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Something went wrong",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      api.get(`/users/${id}`).then((response) => {
        Object.keys(response.data).forEach((key) => {
          setValue(key, response.data[key]);
        });
      });
    }
  }, [id, setValue]);
  return (
    <div>
      <h2>{id ? "Edit User" : "Add User"}</h2>
      <form
        className="p-fluid"
        onSubmit={handleSubmit(onSubmit)}
        aria-busy={loading}
      >
        <div className="field">
          <label htmlFor="name">Name</label>
          <InputText id="name" {...register("name")} disabled={loading} />
          <small className="p-error">{errors.name?.message}</small>
        </div>
        <div className="field">
          <label htmlFor="username">User Name</label>
          <InputText
            id="username"
            {...register("username")}
            disabled={loading}
          />
          <small className="p-error">{errors.username?.message}</small>
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <InputText id="email" {...register("email")} disabled={loading} />
          <small className="p-error">{errors.email?.message}</small>
        </div>
        <div className="field">
          <label htmlFor="age">Age</label>
          <Controller
            name="age"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="age"
                value={field.value}
                onChange={(e) => field.onChange(e.value)}
                className={errors.age ? "p-invalid" : ""}
                disabled={loading}
              />
            )}
          />
          <small className="p-error">{errors.age?.message}</small>
        </div>
        <Button
          type="submit"
          label={id ? "Update" : "Submit"}
          className="p-button-success mt-2"
          loading={loading}
          disabled={loading}
        />
      </form>
    </div>
  );
}
