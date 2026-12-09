export interface CheckoutFormState {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  comment: string;
}

export const EMPTY_FORM: CheckoutFormState = {
  name: "",
  email: "",
  phone: "",
  city: "",
  address: "",
  comment: "",
};
