import validator from "validator";


export const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email is not valid!");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong Password!");
  }
};

export const validateTodoData = (req) => {
  const { title, description } = req.body;
  if (!title || !description) {
    throw new Error("Title and description are required!");
  }
};
