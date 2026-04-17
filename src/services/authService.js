const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (data) => {
    const hash = await bcrypt.hash(data.password, 10);

    return prisma.user.create({
        data: {
            fullName: data.fullName,
            birthDate: new Date(data.birthDate),
            email: data.email,
            password: hash
        }
    });
};

exports.login = async (email, password) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("User not found");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Wrong password");

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return token;
};