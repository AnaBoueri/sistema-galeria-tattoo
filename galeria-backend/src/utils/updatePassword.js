const bcrypt = require("bcrypt");
const pool = require("../config/db");

async function updatePassword() {
    const newPassword = "123";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await pool.query(
        "UPDATE users SET password = $1 WHERE email = $2",
        [hashedPassword, "ana@test.com"]
    );

    console.log("Senha atualizada com sucesso!");
}

updatePassword();