const prisma = require("../config/prisma");

exports.getUserById = async (id) => {
    return prisma.user.findUnique({ where: { id: Number(id) } });
};

exports.getAllUsers = async () => {
    return prisma.user.findMany();
};

exports.blockUser = async (id) => {
    return prisma.user.update({
        where: { id: Number(id) },
        data: { isActive: false }
    });
};