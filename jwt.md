Pehle ek concept samjho: JWT kya hai?
JWT (JSON Web Token) ek digitally signed token hai, jise server user ki identity verify karne ke liye use karta hai.

Login successful hone ke baad server JWT generate karega. Baad mein protected routes par us token ko verify kiya jayega.



Pehle JWT ko thoda samajh lo.
1. JWT kya hai?
JWT ka full form hai JSON Web Token.

Maan lo Raj successfully login karta hai. Server credentials verify karne ke baad ek token generate karta hai.

Example:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Ye token user ki identity represent karta hai. Browser ise future requests mein server ko bhej sakta hai.

JWT ke 3 parts hote hain:
1. Header – Token ka algorithm aur type.
2. Payload – User se related information, jaise user ID.
3. Signature – Token ki authenticity verify karne ke liye.
Important: JWT payload encrypted nahi hota. Ismein password ya sensitive information kabhi store mat karna.
2. JWT package install karo
npm install jsonwebtoken

Import:
const jwt = require("jsonwebtoken");

3. JWT Secret Key
Project ke .env file mein add karo:
JWT_SECRET=my_super_secret_key_12345
JWT_EXPIRES_IN=1d

- JWT_SECRET – Token sign aur verify karne ke liye secret key.
- JWT_EXPIRES_IN – Token kitne time tak valid rahega.
- 1d – One day.
Production mein strong random secret use karna aur .env GitHub par push nahi karna.
4. Login Controller
Ab controllers/authController.js mein existing code ke neeche ye function add karo:
const loginUser = async (req, res) => {
  try {
    // Step 1: Get email and password
    const { email, password } = req.body;

    // Step 2: Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Step 3: Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Step 4: Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    // Step 5: Send response
    res.status(200).json({
      message: "Login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed",
    });
  }
};

Top par JWT import bhi add karna:
const jwt = require("jsonwebtoken");

Aur export update karna:
module.exports = {
  registerUser,
  loginUser,
};

Important concepts
Method	Work
bcrypt.compare()	Password verify karta hai
jwt.sign()	JWT token generate karta hai
process.env.JWT_SECRET	Secret key access karta hai
expiresIn