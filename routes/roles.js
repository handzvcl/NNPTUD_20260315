var express = require("express");
var router = express.Router();
let roleModel = require("../schemas/roles");
let userModel = require("../schemas/users");

/* GET all roles */
router.get("/", async function (req, res, next) {
  try {
    let result = await roleModel.find({});
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

/* GET role by id */
router.get("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await roleModel.findOne({
      _id: id,
    });
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* POST create new role */
router.post("/", async function (req, res, next) {
  try {
    let newRole = new roleModel({
      name: req.body.name,
      description: req.body.description,
    });
    await newRole.save();
    res.send(newRole);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* PUT update role */
router.put("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await roleModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* DELETE role */
router.delete("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let deletedItem = await roleModel.findByIdAndDelete(id);
    if (deletedItem) {
      res.send(deletedItem);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* GET all users by role id */
router.get("/:id/users", async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel
      .find({
        role: id,
      })
      .populate("role");
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;
