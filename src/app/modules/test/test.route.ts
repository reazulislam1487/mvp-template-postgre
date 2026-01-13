import { Router } from "express";
import RequestValidator from "../../middlewares/request_validator";
import { test_controller } from "./test.controller";
import { test_validations } from "./test.validation";

const test_router = Router();

test_router.post(
  "/create",
  RequestValidator(test_validations.create),
  test_controller.create_new_test
);

export default test_router;
