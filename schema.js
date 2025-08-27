const Joi=require("joi");

module.exports.listingSchema=Joi.object({
    listing:Joi.object({
        title:Joi.String().required(),
        description:Joi.String().required(),
        location:Joi.String().required(),
        country:Joi.String().required(),
        price:Joi.String().required(),
        image:Joi.String().allow("",null),

    }).required(),
});
