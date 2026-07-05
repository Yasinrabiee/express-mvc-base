exports.index = (req, res) => {
  res.render("home", {
    title: "Express",
    name: "Yasin",
    lname: "Rabiee",
  });
};
