import { FaInstagram, FaPhone, FaTelegram } from "react-icons/fa";
import { MdFacebook, MdFeedback } from "react-icons/md";

function Footer() {
  return (
    <div className="bg-blue-200  ">
      <div className="container mx-auto px-10 py-5">
        <p className="text-center text-2xl font-bold text-white">
          &copy; 2025 All rights reserved{" "}
        </p>
        <p className="text-center flex flex-col justify-center items-center font-bold text-white ">
          <span className="text-[20px]  ">Get in touch with us</span>
          <div className="flex gap-3 text-xl justify-center text-center items-center ">
          
            <a
              href="https://t.me/Baxromova15"
              target="_blank"
              class="btn-telegram"
              
            >
              <FaTelegram/>
            </a>
              <a href="/contact" class="btn" >
            <MdFeedback/>
            </a>
              <a href="/contact" class="btn" >
            <MdFacebook/>
            </a>
              <a href="/contact" class="btn" >
            <FaInstagram/>
            </a>
          </div>
        </p>
      </div>
    </div>
  );
}

export default Footer;
