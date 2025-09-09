import mongoose from 'mongoose';
const optionSchema = new mongoose.Schema({
  text: String,
  votes: { type: Number, default: 0 },
  votedUsers: [{ type: String }]   // store user IDs
});


const PollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [optionSchema],
  createdAt: { type: Date, default: Date.now },
});


const Poll = mongoose.model('Poll', PollSchema);
export default Poll;