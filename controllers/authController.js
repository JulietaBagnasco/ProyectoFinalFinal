const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const register = async (req, res) => {
  try {
    const { email, password, role } = req.body; // Ahora también podemos recibir un rol si queremos

    // Encriptamos la contraseña de forma segura
    const hashedPassword = await bcrypt.hash(password, 10);

    // Creamos el usuario (si no mandamos role, Sequelize le pone "client" por defecto)
    const user = await User.create({ email, password: hashedPassword, role });

    res.status(201).json({ message: "Usuario creado con éxito", user });
  } catch (error) {
    res.status(400).json({ message: "Error al registrar", error });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // VOLVEMOS A ACTIVAR BCRYPT (Ahora que la base de datos está limpia)
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // Guardamos el ID y el ROL en el token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      },
    );

    return res.json({
      message: "Login exitoso",
      token,
      user: { email: user.email, role: user.role }, // Le avisamos al front quién entró
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al iniciar sesión", error });
  }
};

module.exports = { register, login };
