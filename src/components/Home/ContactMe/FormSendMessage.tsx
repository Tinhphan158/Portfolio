"use client";
import FormItemWrapper from "@/components/Shared/FormItemWrapper";
import Loading from "@/components/Shared/Loading";
import { Form, FormField } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(1, {
    message: "Name cannot be empty.",
  }),
  email: z
    .string()
    .min(1, {
      message: "Email cannot be empty.",
    })
    .email({
      message: "Please enter a valid email address.",
    }),
  message: z.string().min(1, {
    message: "Message cannot be empty.",
  }),
});

export type FormDataMessage = z.infer<typeof formSchema>;

interface IProps {
  loading?: boolean;
  onSubmit: (data: FormDataMessage, reset?: () => void) => void;
}

const FormSendMessage = ({ onSubmit, loading = false }: IProps) => {
  const form = useForm<FormDataMessage>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const handleSendMessage = (data: FormDataMessage) => {
    onSubmit(data, form.reset);
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col items-center gap-y-10"
        onSubmit={form.handleSubmit(handleSendMessage)}
      >
        <div className="flex text-[32px] md:text-[40px] font-bold gap-2">
          <span className="text-white">LEAVE ME</span>{" "}
          <span className="text-primary-office">MESSAGE</span>
        </div>
        <div className="flex flex-col gap-5 w-full max-w-md">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItemWrapper
                label={
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-red-500">*</span>
                    <span>Name</span>
                  </div>
                }
              >
                <Input
                  className="bg-white text-black rounded-md py-1.5 px-3 h-10 placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary-office"
                  {...field}
                  disabled={loading}
                  placeholder="Name"
                />
              </FormItemWrapper>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItemWrapper
                label={
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-red-500">*</span>
                    <span>Email</span>
                  </div>
                }
              >
                <Input
                  className="bg-white text-black rounded-md py-1.5 px-3 h-10 placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary-office"
                  {...field}
                  disabled={loading}
                  placeholder="Email"
                />
              </FormItemWrapper>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItemWrapper
                label={
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-red-500">*</span>
                    <span>Your Message</span>
                  </div>
                }
              >
                <Textarea
                  className="bg-white min-h-[160px] text-black border-gray-500 rounded-md py-1.5 px-3 placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary-office"
                  {...field}
                  disabled={loading}
                  placeholder="Your Message"
                />
              </FormItemWrapper>
            )}
          />

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center hover:cursor-pointer hover:scale-105 group mt-5 relative min-w-[180px] bg-primary-office text-black py-4 px-4 rounded-full font-medium overflow-hidden disabled:opacity-50 disabled:scale-100"
          >
            {loading ? <Loading /> : "Send Message"}

            <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:[transform:skew(-12deg)_translateX(100%)] transition-transform duration-700 bg-white/20"></span>
          </button>
        </div>
      </form>
    </Form>
  );
};

export default FormSendMessage;
