const expect = require("chai").expect;
const supertest = require("supertest");

describe("Petstore API - Create User Test", function () {
  it("Should create a new user successfully", function (done) {
    supertest("https://petstore.swagger.io")
      .post("/v2/user")
      .send({
        id: 1,
        username: "frayogi",
        firstName: "Ananda",
        lastName: "string",
        email: "string",
        password: "string",
        phone: "string",
        userStatus: 0,
      })
      .set("Accept", "application/json")
      .end(function (err, res) {
        if (err) return done(err);

        // Validasi status code 200 OK
        expect(res.status).to.equal(200);

        // Validasi respons sukses dari server
        expect(res.body.code).to.equal(200);

        done();
      });
  });
});
