import { Jwt } from "./../../../node_modules/@types/jsonwebtoken/index.d";
import bcrypt from "bcryptjs";
import { pool } from "../../db";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  //check if the user exist -- done
  //check if the pass match
  //check the user status
  //if tpass ALL then generate JWT token

  const { email, password } = payload;

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );
  console.log(user.rows[0]);
  if (user.rowCount === 0) {
    throw new Error("Invalid Credential");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalid Credential");
  }

  if (!user.rows[0].is_active) {
    throw new Error("Access Denied");
  }
};

export const authService = {
  loginUserIntoDB,
};
