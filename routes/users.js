var express = require("express");
var router = express.Router();
let userModel = require("../schemas/users");

/* GET all users */
router.get("/", async function (req, res, next) {
  try {
    let result = await userModel.find({}).populate("role");
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

/* GET user by id */
router.get("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel
      .findOne({
        _id: id,
      })
      .populate("role");
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* POST create new user */
router.post("/", async function (req, res, next) {
  try {
    let newUser = new userModel({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      role: req.body.role,
    });
    await newUser.save();
    res.send(newUser);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* PUT update user */
router.put("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await userModel
      .findByIdAndUpdate(id, req.body, {
        new: true,
      })
      .populate("role");
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* DELETE user (soft delete) */
router.delete("/:id", async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await userModel
      .findByIdAndUpdate(
        id,
        {
          status: false,
        },
        {
          new: true,
        },
      )
      .populate("role");
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* POST enable user */
router.post("/enable", async function (req, res, next) {
  try {
    let email = req.body.email;
    let username = req.body.username;
    let user = await userModel
      .findOne({
        email: email,
        username: username,
      })
      .populate("role");
    if (user) {
      user.status = true;
      await user.save();
      res.send(user);
    } else {
      res
        .status(404)
        .send({ message: "User not found with provided email and username" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* POST disable user */
router.post("/disable", async function (req, res, next) {
  try {
    let email = req.body.email;
    let username = req.body.username;
    let user = await userModel
      .findOne({
        email: email,
        username: username,
      })
      .populate("role");
    if (user) {
      user.status = false;
      await user.save();
      res.send(user);
    } else {
      res
        .status(404)
        .send({ message: "User not found with provided email and username" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
