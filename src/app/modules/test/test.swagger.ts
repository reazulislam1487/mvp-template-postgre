export const testSwaggerDocs = {
  "/api/test/create": {
    post: {
      tags: ["test"],
      summary: "test create",
      description: "This is auto generated test create API",
      requestBody: { required: true, content: { "application/json": { schema: { type: "object", required: ["name"], properties: { name: { type: "string", example: "John Doe" } } } } } },
      responses: { 201: { description: "test created successfully" }, 400: { description: "Validation error" } }
    }
  }
};