import jwt from 'jsonwebtoken';
import axios from 'axios';
import User from '../models/userModel.js';

const googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: 'Google token missing' });
    }

    const googleResponse = await axios.get(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${token}`
    );

    const { email, name } = googleResponse.data;

    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid Google token response' });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ name, email, password: null });
      await user.save();
    }

    const authToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({ success: true, token: authToken });
  } catch (error) {
    console.error('Google login error:', error?.response?.data || error.message);
    res
      .status(500)
      .json({ success: false, message: 'Google authentication failed' });
  }
};

export default googleLogin;
