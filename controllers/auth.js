const User = require('../models/user'); 
const bcrypt = require('bcrypt');

exports.join = async(req, res, next) => {
    const{ nick, email, password } = req.body;
    try {
        const exUser = await User.findOne({ where: { email }});
        if (exUser) {
            return res.redirect('/join?error=exist');
        }
        const hash = await bcrypt.hash(password, 15); // 높게 할 수록 보안에 좋지만 느림
        await User.create({
            email,
            nick,
            password: hash,
        });
        return res.redirect('/'); 
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.login = () => {

}

exports.logout = () => {

};