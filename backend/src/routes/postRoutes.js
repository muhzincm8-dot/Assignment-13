import { Router } from "express";
import postModel from "../models/postModel.js";

const router = Router();

router.get("/getPost", async (req, res) => {
        const posts = await postModel.find().select('-_id -__v  +content');
        res.json(posts);
});

router.post("/addPost", async (req, res) => {
  try{
        const post = await postModel.create(req.body);
        res.json(post);
        } catch(err){
          res.status(400).json({error: err.message})
        }
});

router.delete("/delete/:id", async (req, res) => {
  const id = req.params.id;
        await postModel.findOneAndDelete({userid:id});
        res.json({ message: "Post deleted successfully" });

});

router.put("/update/:id", async (req, res) => {
  const id = req.params.id;
        const updatedPost = await postModel.findOneAndUpdate(
            {userid:id},
            req.body,
            {new:true}
        );
        res.json(updatedPost);
});
router.get('/:id', async(req,res) => {
  console.log("getting ", req.params);

  let id = req.params.id;
  const post = await postModel.find({userid:id});
  res.json(post)
})
export default router;