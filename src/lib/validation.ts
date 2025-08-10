import Joi from 'joi';

export const projectSchema = Joi.object({
  name: Joi.string().max(255).required(),
  description: Joi.string().optional(),
  start_date: Joi.date().optional(),
  end_date: Joi.date().optional(),
  status: Joi.string().valid('planned', 'in-progress', 'completed').required()
});

export const taskSchema = Joi.object({
  project_id: Joi.number().required(),
  title: Joi.string().max(255).required(),
  description: Joi.string().optional(),
  assigned_to: Joi.number().optional(),
  due_date: Joi.date().optional(),
  status: Joi.string().valid('not-started', 'in-progress', 'completed').required()
});