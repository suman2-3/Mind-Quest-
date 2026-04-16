import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
  host: "localhost",
  user: "Suman",
  password: "@sql_passowrdforRoot",
  database: "quizdb"
});