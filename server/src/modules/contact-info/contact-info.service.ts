import type { ContactInfoDTO } from "../../types/contracts";
import { NotFoundError } from "../../utils/app-error";
import { ContactInfoModel, type IContactInfo } from "./contact-info.model";
import type {
  CreateContactInfoBody,
  UpdateContactInfoBody,
} from "./contact-info.validation";

function toContactInfoDTO(
  doc: Pick<
    IContactInfo,
    "_id" | "address" | "lan" | "lat" | "email" | "fax" | "phone" | "createdAt" | "updatedAt"
  >,
): ContactInfoDTO {
  return {
    id: doc._id.toString(),
    address: doc.address,
    lan: doc.lan ?? "",
    lat: doc.lat ?? "",
    email: doc.email ?? "",
    fax: doc.fax ?? "",
    phone: doc.phone ?? "",
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

export class ContactInfoService {
  async getAllContactInfo(): Promise<ContactInfoDTO[]> {
    const docs = await ContactInfoModel.find().sort({ createdAt: 1 }).lean();
    return docs.map((d) => toContactInfoDTO(d));
  }

  async getContactInfoById(id: string): Promise<ContactInfoDTO> {
    const doc = await ContactInfoModel.findById(id).lean();
    if (!doc) {
      throw new NotFoundError(`Contact info not found with id: ${id}`);
    }
    return toContactInfoDTO(doc);
  }

  async createContactInfo(body: CreateContactInfoBody): Promise<ContactInfoDTO> {
    const created = await ContactInfoModel.create(body);
    return toContactInfoDTO(created);
  }

  async updateContactInfo(
    id: string,
    body: UpdateContactInfoBody,
  ): Promise<ContactInfoDTO> {
    const updated = await ContactInfoModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new NotFoundError(`Contact info not found with id: ${id}`);
    }
    return toContactInfoDTO(updated);
  }

  async deleteContactInfo(id: string): Promise<void> {
    const deleted = await ContactInfoModel.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundError(`Contact info not found with id: ${id}`);
    }
  }
}

export const contactInfoService = new ContactInfoService();
