import Joi from "joi";

const gameSchema = Joi.object({
  title: Joi.string().required(),
  genre: Joi.string().required(),
  device: Joi.string().required(),
  platform: Joi.string().required(),
  price: Joi.number().min(0.1).required(),
  img_url: Joi.string().uri().optional(),
  release_date: Joi.date().optional(),
  like_count: Joi.number().min(0).optional(),
  cashback: Joi.number().min(0).optional(),
  discount: Joi.number().min(0).optional(),
  region: Joi.string().required(),
});

export default gameSchema;
