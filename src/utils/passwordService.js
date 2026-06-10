const argon2 = require("argon2");
class PasswordService {
    static async hashPassword(password) {
        try {
            return await argon2.hash(password, {
                type: argon2.argon2id,
                memoryCost: 2 ** 16, 
                timeCost: 3,
                parallelism: 1,
                hashLength: 32
            });
        } catch (error) {
            throw new Error('Password hashing failed');
        }
    }

    static async verifyPassword(hash, password) {
        try {
            return await argon2.verify(hash, password);
        } catch (error) {
            throw new Error('Password verification failed');
        }
    }
}

module.exports = PasswordService; 