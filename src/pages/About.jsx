function About() {
  return (
    <div className="flex flex-col items-center justify-center ">
      <h1 className=" cursive3 text-[30px] font-bold ">About Us</h1>

      <h3 className="font-bold text-xl mt-6">
        You can always find us here 👇{" "}
      </h3>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4523.5659320149625!2d69.20401147087021!3d41.222783379193274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae6136b1d6ff33%3A0x3c951a01576e8486!2z0KLQoNCmIEdvbGRlbiBsaWZl!5e0!3m2!1sru!2s!4v1764341098291!5m2!1sru!2s"
        width="900"
        height="450"
        className="border:0"
        allowFullscreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}

export default About;
