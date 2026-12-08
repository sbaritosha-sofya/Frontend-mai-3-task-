export interface CheckoutFormState {
  name: string;
  phone: string;
  address: string;
  comment: string;
}

export const EMPTY_FORM: CheckoutFormState = {
  name: "",
  phone: "",
  address: "",
  comment: "",
};
