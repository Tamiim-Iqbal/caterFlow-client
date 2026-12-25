export type FoodCategory =
  | "appetizer"
  | "main_course"
  | "side_dish"
  | "dessert"
  | "beverage";

export type CateringPackage = {
  _id: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  category: string;
  pricePerPerson: number;
  minGuests: number;
  additionalInfo?: string;
  menuItems: {
    name: string;
    description: string;
    foodCategory: FoodCategory;
    image?: string;
  }[];
  businessName: string;
  managerName: string;
  managerEmail: string;
  orderCount: number;
  approvalStatus: string;
  createdAt: string;
  updatedAt: string;
};