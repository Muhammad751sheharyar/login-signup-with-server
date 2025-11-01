const { user } = require("../dbSchema/schema");
const router = require('../router/route');
const bcrypt = require('bcrypt');
const saltRounds = 10;
const hashy = require('hashy')
async function signup(req, res) {
    try {

        const { Fname, Lname, Email, Password } = req.body;
        hashy.hash(Password, function (error, hash) {
            if (error) {
                return console.log(error);
            }
            const newUser = new user({ Fname, Lname, Email, Password:hash });
            console.log(newUser);
             newUser.save();
            res.send("user saved success")
            console.log("generated hash: ", hash);
        });


    } catch (err) {
        console.log("Not Found", err)
    }

}

async function login(req, res) {
    try {
        let { Email } = req.body;
        const userEmail = await user.findOne({ Email });
        // let loginUser = await user.findOne({ Email:"daniag@gmail.com" });

        res.send("login successfully ");
        console.log("loginUser" + userEmail)
    } catch (err) {

        res.send("Error")
        console.log(err)

    }
}
module.exports = { signup, login };
