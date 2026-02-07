const Joi = require("joi");

const planIdValidation = Joi.object({
  planId: Joi.string().length(24).required()
});

module.exports = {
  planIdValidation
};
