"use client";
import React from "react";
import { FormControl, FormItem, FormLabel, FormMessage } from "../ui/form";

interface IProps {
  children: React.ReactNode;
  label?: React.ReactNode;
}

const FormItemWrapper = ({ children, label }: IProps) => {
  return (
    <FormItem>
      {label && (
        <div className="flex items-center justify-between">
          <FormLabel className="body-s text-neutral/700">{label}</FormLabel>
        </div>
      )}
      <FormControl>{children}</FormControl>
      <FormMessage />
    </FormItem>
  );
};

export default FormItemWrapper;
