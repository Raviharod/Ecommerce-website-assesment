

exports.signup = (req,res)=>{
  const data = req.body;
  console.log("data");
  return res.status(200).json({ message: "login successfull"});
}

