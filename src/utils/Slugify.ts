import { Model, ModelCtor } from "sequelize-typescript";
import slugify from "slugify";
import { Op } from "sequelize";
import { nanoid } from "nanoid";

const generateUniqueSlug = async ({
  model,
  text,
  id,
}: {
  model: ModelCtor<Model>;
  text: string;
  id?: number;
}): Promise<string> => {
  text = text.length > 50 ? text.slice(0, 50) : text;

  let slug = slugify(text, { lower: true });
  let isExists = await model.findOne({
    where: {
      slug,
      ...(id ? { id: { [Op.ne]: id } } : {}),
    },
  });
  while (isExists) {
    const random = nanoid(4);
    slug = `${slug}-${random}`;
    isExists = await model.findOne({ where: { slug } });
  }

  return slug;
};

export default generateUniqueSlug;
