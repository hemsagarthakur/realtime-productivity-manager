import { getUserInsights } from "../services/analytics.js";

export const getInsights = async (req, res, next) => {
  try {
    res.json(await getUserInsights(req.user._id));
  } catch (error) {
    next(error);
  }
};
