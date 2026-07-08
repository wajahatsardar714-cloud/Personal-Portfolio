import UserModel from '../models/User.js';
import ContentModel from '../models/PortfolioContent.js';

let dbReady = false;
const fallbackUsers = [];
const fallbackContent = {};

export const setDbReady = (ready) => {
  dbReady = ready;
};

export const getContentByType = async (type) => {
  if (dbReady) {
    const content = await ContentModel.findOne({ type });
    return content ? content.data : {};
  }
  return fallbackContent[type] || {};
};

export const saveContentByType = async (type, data) => {
  if (dbReady) {
    const content = await ContentModel.findOneAndUpdate(
      { type },
      { $set: { data } },
      { new: true, upsert: true }
    );
    return content.data;
  }
  fallbackContent[type] = data;
  return fallbackContent[type];
};

export const findUserByEmail = async (email) => {
  if (dbReady) {
    return UserModel.findOne({ email });
  }
  return fallbackUsers.find((user) => user.email === email) || null;
};

export const createUser = async (payload) => {
  if (dbReady) {
    return UserModel.create(payload);
  }
  const user = { ...payload, _id: `${Date.now()}`, createdAt: new Date() };
  fallbackUsers.push(user);
  return user;
};
