import { IItemLabel } from "@/lib/types";
import FormSendMessage, { FormDataMessage } from "./FormSendMessage";
import ListInfoContact from "./ListInfoContact";

interface IProps {
  loading?: boolean;
  onSubmit: (data: FormDataMessage, reset?: () => void) => void;
  listItems: IItemLabel[];
}

const ContactMe = ({ listItems, onSubmit, loading }: IProps) => {
  return (
    <div
      id="contact"
      className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-8 w-full"
    >
      <FormSendMessage onSubmit={onSubmit} loading={loading} />
      <ListInfoContact listItems={listItems} />
    </div>
  );
};

export default ContactMe;
