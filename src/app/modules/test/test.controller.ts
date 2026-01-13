import catchAsync from "../../utils/catch_async";
import manageResponse from "../../utils/manage_response";
import httpStatus from "http-status";
import { test_service } from "./test.service";

const create_new_test = catchAsync(async (req, res) => {
  const result = await test_service.create_new_test_into_db();
  manageResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "New test created successfully!",
    data: result,
  });
});

export const test_controller = { create_new_test };
