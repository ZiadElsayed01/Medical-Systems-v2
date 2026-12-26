import type { HeroMediaType } from "../../types/contracts";

export interface SeedHeroPhoto {
  photoUrl: string;
  mediaType: HeroMediaType;
  order: number;
}

export const seedHeroPhotosData: SeedHeroPhoto[] = [
  {
    photoUrl:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=85",
    mediaType: "image",
    order: 0,
  },
  {
    photoUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=85",
    mediaType: "image",
    order: 1,
  },
  {
    photoUrl:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1600&q=85",
    mediaType: "image",
    order: 2,
  },
  {
    photoUrl:
      "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1600&q=85",
    mediaType: "image",
    order: 3,
  },
  {
    photoUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    mediaType: "image",
    order: 4,
  },
];

export const seedAboutData = {
  Introduction: {
    title: "Pioneering Excellence in Medical Equipment & Hospital Solutions",
    subTitle: "Your Trusted Healthcare Technology Partner Since 1995",
    description:
      "For over two decades, Medical Systems has been at the forefront of healthcare innovation across Egypt and the MENA region, delivering turnkey diagnostic imaging, critical care, surgical theater, and clinical laboratory systems. We partner with world-renowned manufacturers to empower hospitals, specialized clinics, and medical centers with certified, high-reliability technologies backed by 24/7 biomedical engineering support.",
  },
  about:
    "Founded in 1995, Medical Systems bridges global medical technology innovators with healthcare institutions throughout the Middle East and North Africa. Our certified biomedical engineers provide end-to-end lifecycle services including hospital room planning, turnkey installation, clinical application training, preventive maintenance, and genuine spare parts logistics.",
  managerMessage:
    "Our mission has always been clear: equip physicians and clinicians with dependable, life-saving technologies so every patient receives accurate diagnosis and world-class care. Through strict adherence to ISO 13485 quality standards and enduring partnerships with hospital leaders, we continue to elevate clinical excellence every day.",
};

export const seedContactInfoData = {
  address: "42 Healthcare Innovation Tower, New Cairo Medical District, Cairo, Egypt",
  lat: "30.0444",
  lan: "31.2357",
  email: "info@medical-systems.com",
  phone: "+20 2 2618 4500",
  fax: "+20 2 2618 4509",
};
