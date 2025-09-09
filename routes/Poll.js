import { Router} from 'express'
import Poll from '../models/Poll.js'
const router = Router()

// Create a new poll
router.post('/create', async (req, res) => {
  const { question, options } = req.body;
  try {
    const newPoll = new Poll({ question, options: options.map(option => ({ text: option, votes: 0 })) });
    await newPoll.save();
    res.status(201).json(newPoll);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error creating poll' });
  }
});


router.get('/',async(req,res)=>{
  try{
    const polls=await Poll.find();
    res.status(200).json(polls);
  }catch(error){
    console.log(error);
    res.status(500).json({ message: 'Error fetching polls' });
  }
})

router.get('/:id',async(req,res)=>{
  try{
    const poll=await Poll.findById(req.params.id);
    if(!poll){
      return res.status(404).json({ message: 'Poll not found' });
    }
    res.status(200).json(poll);
  }catch(error){
    console.log(error);
    res.status(500).json({ message: 'Error fetching poll' });
  }
})

router.post("/:id/vote", async (req, res) => {
  
  try {
    const { optionIndex, userId } = req.body;
    const poll = await Poll.findById(req.params.id);

    if (!poll) return res.status(404).json({ message: "Poll not found" });

    // selected option
    const option = poll.options[optionIndex];

    // check if already voted in this option
    if (option.votedUsers.includes(userId)) {
      return res.status(400).json({ message: "You have already voted this option" });
    }

    // increment votes
    option.votes += 1;
    option.votedUsers.push(userId);

    await poll.save();
    res.json(poll);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
