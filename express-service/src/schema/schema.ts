import { model, Schema } from "mongoose";

export interface OrderSchemaTypes extends Document {
  product_name: string;
  product_description?: string;
  quantity: number;
  status: string;
}

const orderSchema = new Schema<OrderSchemaTypes>({
  product_name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
  },
  product_description: {
    type: String,
    trim: true,
  },
  quantity: {
    type: Number,
    required: [true, "Quantity is required"],
    default: 1,
    trim: true,
  },
  status: {
    type: String,
    required: [true, "Status is required"],
    default: "pending",
    trim: true,
  },
});

const OrderModel = model<OrderSchemaTypes>("order", orderSchema);
export default OrderModel;
