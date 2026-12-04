🔐 1. bcrypt kya hai?
bcrypt ek Node.js package hai jo passwords ko hash karne ke liye use hota hai.

Maan lo user registration ke time password enter karta hai:
Name: Raj
Email: raj@gmail.com
Password: raj12345

Agar hum password directly MongoDB mein save kar dein, toh database mein aisa dikhega:
{
  "name": "Raj",
  "email": "raj@gmail.com",
  "password": "raj12345"
}

Problem: Agar database leak ho gaya, toh attackers users ke actual passwords dekh sakte hain.

Is problem ko solve karne ke liye bcrypt use hota hai.
2. Password Hashing kya hai?
Hashing ek process hai jo original password ko ek fixed-format hash value mein convert kar deta hai.

Example:
Original Password:
raj12345

Hashed Password:
$2b$10$N9qo8uLOickgx2ZMRZoMye...

Ab MongoDB mein original password ki jagah hashed password save hoga.

Important: Hashing encryption nahi hai. Hash ko normally reverse karke original password nahi nikala ja sakta.
3. bcrypt install kaise karein?
Terminal mein:
npm install bcrypt

Iske baad hum ise controller mein import karenge:
const bcrypt = require("bcrypt");

4. bcrypt ke important methods
Abhi tumhe do methods samajhne hain:
A. bcrypt.hash()
Password ko hash karta hai.
const hashedPassword = await bcrypt.hash(password, 10);

Ismein:
- password → User ka original password.
- 10 → Salt rounds (hashing cost factor).
- await → Hashing complete hone ka wait.
- hashedPassword → Generated hash.
B. bcrypt.compare()
Login ke time password verify karta hai.
const isMatch = await bcrypt.compare(
    enteredPassword,
    user.password
);

Ye check karta hai ki user ne jo password enter kiya hai, woh database mein stored hash se match karta hai ya nahi.

Result:
- true → Password correct.
- false → Password incorrect.
5. Authentication mein bcrypt kahan use hoga?
Stage	bcrypt method	Purpose
Registration	bcrypt.hash()	Password hash karna
Login	bcrypt.compare()	Password verify karna


Ek important baat: Login ke time password ko dobara hash karke direct compare nahi karte. compare() use karte hain, kyunki bcrypt hashing mein salt bhi use karta hai.



🧂 1. Salt kya hota hai?
Salt ek random value hoti hai jo password hashing ke time original password ke saath use hoti hai.

Iska main purpose hai ki same password hone ke baad bhi alag-alag users ke password hashes different hon.
Example: Salt ke bina
Maan lo do users ka password same hai:
User 1: raj12345
User 2: raj12345

Agar hashing mein salt use nahi hota, toh dono ka hash same ho sakta hai.
User 1: abcXYZ123
User 2: abcXYZ123

Isse attacker ko pata chal sakta hai ki dono users ka password same hai.
Example: Salt ke saath
Ab dono passwords ke liye alag random salt generate hota hai.
User 1:
Password: raj12345
Salt: A7X92
Hash: hash(password + salt)

User 2:
Password: raj12345
Salt: K8P31
Hash: hash(password + salt)

Result:
User 1: $2b$10$differentHash123...
User 2: $2b$10$anotherHash456...

Same password hone ke bawajood hashes different hain.
2. bcrypt mein Salt Rounds kya hain?
Tumne ye code dekha tha:
const hashedPassword = await bcrypt.hash(password, 10);

Yahan 10 ko Salt Rounds kehte hain.

Ye hashing ki computational cost control karta hai.
- 10 rounds → comparatively faster.
- 12 rounds → comparatively slower.
- Higher rounds → hashing mein zyada computation.
Higher rounds ka matlab automatically unlimited security nahi hai. Performance aur security ke beech balance rakhna hota hai.
3. Kya hume manually Salt generate karna padega?
Nahi! 😄

Bcrypt automatically salt generate aur hash ke andar store karta hai.

Example:
const hashedPassword = await bcrypt.hash(password, 10);

Login ke time:
const isMatch = await bcrypt.compare(
    enteredPassword,
    user.password
);

Bcrypt stored hash se salt aur cost information read karke comparison handle karta hai.

Tumhe separately salt database mein store karne ki zaroorat nahi hai.