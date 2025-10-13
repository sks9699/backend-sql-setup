const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const bodyParser = require("body-parser");
const cors = require("cors");

const db = require("./app/models");
db.sequelize.sync();

app.get('/', (req, res) => {
  res.send('Welcome');
});

app.use(cors());

// parse requests of content-type - application/json
app.use(bodyParser.json({
  limit: '50mb'
}));

// parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({
  limit: '50mb',
  extended: true
}));

require("./app/routes/user.routes")(app);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});