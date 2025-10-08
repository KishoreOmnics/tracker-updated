import * as Yup from "yup";

export const validationSchema = [
  Yup.object({
    name: Yup.string().required("Name is required").min(2, "Too short"),
  }),
  Yup.object({
    age: Yup.number()
      .required("Age is required")
      .min(18, "You must be at least 18")
      .max(100, "Age seems invalid"),
  }),
  Yup.object({
    profession: Yup.string()
      .required("Profession is required")
      .min(2, "Too short"),
  }),
  Yup.object({
    salary: Yup.number()
      .required("Salary is required")
      .min(1000, "Salary must be at least 1000"),
  }),
  Yup.object({
    maritalStatus: Yup.string()
      .oneOf(["Single", "Married", "Other"], "Select a valid marital status")
      .required("Marital status is required"),
  }),
];
