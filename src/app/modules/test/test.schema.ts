import { Schema, model } from "mongoose";
import { T_Test } from "./test.interface";

const test_schema = new Schema<T_Test>({});

export const test_model = model("test", test_schema);
