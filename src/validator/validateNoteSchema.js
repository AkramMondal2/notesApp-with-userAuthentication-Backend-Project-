import yup from "yup";

export const validateNoteSchema = yup.object({
  title: yup.string().trim().min(3, "Title must have 3 character").required(),
  description: yup
    .string()
    .trim()
    .min(10, "description must have 10 character")
    .required(),
});
