2. Important concepts samjho
A. User.findOne()
const existingUser = await User.findOne({ email });

Ye MongoDB mein check karta hai ki given email se koi user already registered hai ya nahi.

Example:

Database mein:
{
  "name": "Amit",
  "email": "amit@gmail.com"
}

Agar koi same email se registration karta hai, toh findOne() existing user return karega.

Agar user nahi mila, toh null return karega.
B. bcrypt.hash()
const hashedPassword = await bcrypt.hash(password, 10);

Ye original password ko hash mein convert karta hai.

10 salt rounds hain. Ye hashing ko computationally expensive banate hain, jisse password cracking difficult hoti hai.
C. User.create()
const newUser = await User.create({
  name,
  email,
  password: hashedPassword,
});

Ye MongoDB mein new user document create aur save karta hai.

Notice: Hum original password nahi, hashedPassword save kar rahe hain.
D. try...catch
Database operation fail ho sakta hai. Jaise MongoDB connection issue ya validation error.
- try mein main code execute hota hai.
- catch mein error handle hota hai.
E. HTTP Status Codes
Status	Meaning
201	User successfully created
409	Email already exists
500	Server error


3. Registration ka complete flow
User submits registration form
           ↓
      req.body
           ↓
    User.findOne()
           ↓
   Email already exists?
       ↙         ↘
     Yes          No
      ↓            ↓
   409 Error    bcrypt.hash()
                    ↓
                User.create()
                    ↓
                201 Success


                1. _id kya hai?
1. Jab hum MongoDB mein koi document create karte hain, toh MongoDB automatically us document ko ek unique identifier deta hai, jise _id kehte hain.


2. newUser._id ka meaning
- newUser → Database mein save hua user document.
- ._id → Us user ki unique MongoDB ID.