import type { AboutDTO } from "../../types/contracts";
import { NotFoundError } from "../../utils/app-error";
import { AboutModel, type IAbout } from "./about.model";
import type { AboutBody } from "./about.validation";

function toAboutDTO(
  doc: Pick<
    IAbout,
    "_id" | "Introduction" | "about" | "managerMessage" | "createdAt" | "updatedAt"
  >,
): AboutDTO {
  return {
    id: doc._id.toString(),
    Introduction: {
      title: doc.Introduction?.title ?? "",
      subTitle: doc.Introduction?.subTitle ?? "",
      description: doc.Introduction?.description ?? "",
    },
    about: doc.about ?? "",
    managerMessage: doc.managerMessage ?? "",
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

export class AboutService {
  async getAllAbout(): Promise<AboutDTO[]> {
    const docs = await AboutModel.find().sort({ createdAt: 1 }).lean();
    return docs.map((d) => toAboutDTO(d));
  }

  async getAboutById(id: string): Promise<AboutDTO> {
    const doc = await AboutModel.findById(id).lean();
    if (!doc) {
      throw new NotFoundError(`About record not found with id: ${id}`);
    }
    return toAboutDTO(doc);
  }

  async createAbout(body: AboutBody): Promise<AboutDTO> {
    const created = await AboutModel.create(body);
    return toAboutDTO(created);
  }

  async updateAbout(id: string, body: AboutBody): Promise<AboutDTO> {
    const updated = await AboutModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new NotFoundError(`About record not found with id: ${id}`);
    }
    return toAboutDTO(updated);
  }

  async deleteAbout(id: string): Promise<void> {
    const deleted = await AboutModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundError(`About record not found with id: ${id}`);
    }
  }
}

export const aboutService = new AboutService();
