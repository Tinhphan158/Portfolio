import Link from "next/link";
import { BsFillTelephonePlusFill } from "react-icons/bs";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <div className="border-t px-10 py-15 text-white flex flex-col items-start md:items-center md:flex-row gap-y-10 justify-between mt-20 bg-primary-bg">
      <div className="flex flex-col gap-y-2">
        <span className="flex items-center gap-2">
          <BsFillTelephonePlusFill />
          Call for me:{" "}
          <span className=" hover:text-primary-office hover:cursor-pointer hover:underline hover:underline-offset-2">
            0379361210
          </span>
        </span>
        <Link
          href="mailto:phantrongtinh1508@gmail.com@gmail.com"
          className="flex items-center gap-2"
        >
          <MdEmail />
          For work:{" "}
          <span className=" hover:text-primary-office hover:cursor-pointer hover:underline hover:underline-offset-2">
            phantrongtinh1508@gmail.com
          </span>
        </Link>
      </div>
      <span>&#169; Coypyright develop by Phan Trong Tinh</span>
      <div className="flex items-center gap-4">
        <Link
          href="https://www.facebook.com/phan.trong.tinh.752769"
          className="text-white transition-all duration-300 hover:text-primary-office hover:cursor-pointer"
          target="_blank"
        >
          <FaFacebookSquare className="text-[40px]" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/tinh-phan-4a5023305"
          className="text-white transition-all duration-300 hover:text-primary-office hover:cursor-pointer"
          target="_blank"
        >
          <FaLinkedin className="text-[40px]" />
        </Link>
        <Link
          href="https://github.com/21522683"
          className="text-white transition-all duration-300 hover:text-primary-office hover:cursor-pointer"
          target="_blank"
        >
          <FaGithub className="text-[40px]" />
        </Link>
      </div>
    </div>
  );
};

export default Footer;
