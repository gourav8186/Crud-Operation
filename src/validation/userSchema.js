import * as yup from "yup";

export const userSchema = yup.object({
    name: yup.string().required("Name is required"),
    username: yup.string().required("User Name is required"),
    email: yup.string().email("Invalid email format").required("Email is required"),
    age: yup
        .number()
        .positive("Age must be a positive number")
        .required("Age is required").integer("Age must be an integer"),
})
export default userSchema;