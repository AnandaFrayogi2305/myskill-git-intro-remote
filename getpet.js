const expect = require("chai").expect;
const supertest = require("supertest");

describe("Petstore Automation Test - Create and Get", function () {
  const petId = 99999;

  // 1. Buat data (POST) dulu sebelum dites
  before(function (done) {
    supertest("https://petstore.swagger.io")
      .post("/v2/pet")
      .send({
        id: petId,
        name: "doggie_test",
        status: "available",
      })
      .set("Accept", "application/json")
      .end(function (err, res) {
        if (err) return done(err);
        done();
      });
  });

  // 2. Jalankan tes GET untuk mengambil data yang baru dibuat
  it("Should get the pet information successfully", function (done) {
    supertest("https://petstore.swagger.io")
      .get(`/v2/pet/${petId}`)
      .set("Accept", "application/json")
      .end(function (err, res) {
        if (err) return done(err);

        expect(res.status).to.equal(200);
        expect(res.body.id).to.equal(petId);
        expect(res.body.name).to.equal("doggie_test");

        done();
      });
  });
});
