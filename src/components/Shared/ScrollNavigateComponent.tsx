"use client";
import useScrollNavigate from "@/hooks/useScrollNavigate";
interface IProps {
  param: string;
  idElement: string;
  offsetTop?: number;
}
export default function ScrollNavigateComponent({
  idElement,
  param,
  offsetTop = 100,
}: IProps) {
  useScrollNavigate(param, idElement, offsetTop);
  return null;
}
