import { useEffect, useRef } from "react";
import Typed, { TypedOptions } from "typed.js";

interface IProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  backDelay?: number;
  loop?: boolean;
  className?: string;
}

const TypedText = ({
  strings = [],
  backDelay = 1000,
  typeSpeed = 50,
  backSpeed = 30,
  loop = true,
  className,
}: IProps) => {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const options: TypedOptions = {
      strings,
      typeSpeed,
      backSpeed,
      backDelay,
      loop,
      showCursor: false,
    };

    const typed = new Typed(el.current!, options);

    return () => {
      typed.destroy();
    };
  }, [strings, typeSpeed, backSpeed, backDelay, loop]);

  return (
    <div className="flex items-center">
      <span className={className} ref={el} />
    </div>
  );
};

export default TypedText;
