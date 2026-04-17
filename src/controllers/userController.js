const userService = require("../services/userService");

exports.getUser = async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
};

exports.getAll = async (req, res) => {
    const users = await userService.getAllUsers();
    res.json(users);
};

exports.block = async (req, res) => {
    const user = await userService.blockUser(req.params.id);
    res.json(user);
};