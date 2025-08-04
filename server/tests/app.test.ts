import request from "supertest";
import app from "../src/app";

describe("App controller", () => {
  let server: any;
  beforeEach(() => {
    server = app.listen(4000);
  });

  it("should return status 200", async () => {
    const response = await request(server).get("/root/ping");

    expect(response.status).toBe(200);
    expect(response.body.message).toEqual("hello world!");
  });
  it("should return 401 without token", async () => {
    const response = await request(server).get("/auth");

    expect(response.status).toBe(401);
  });

  afterEach(() => {
    server.close();
  });
});
