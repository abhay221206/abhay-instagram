import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

const instagram = [
  {
    username: "Karan",
    password: "1234"
  }
];

app.get('/get', (req, res) => {
  res.json(instagram);
});

app.post('/post', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password required"
    });
  }

  const data = {
    username,
    password
  };

  instagram.push(data);


  res.json({
    message: "User added successfully",
    data: instagram
  });
});

app.listen(15000, () => {
  console.log('Server running on port 15000');
});