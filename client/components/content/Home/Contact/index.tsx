import * as React from "react";
import { FiPhoneCall, FiMail } from "react-icons/fi";
import { MdOutlineMyLocation } from "react-icons/md";
import { useAnimate } from "framer-motion";
import { CyberDecodeText } from "@/components/reusable/Animation";

const Contact = ({ isIntersecting }: { isIntersecting: boolean }) => {
  const [container, animate] = useAnimate();
  React.useEffect(() => {
    if (isIntersecting) {
      animate(".tiny-title", { opacity: [0, 1], y: [30, 0], filter: ["blur(6px)", "blur(0px)"] }, { duration: 0.85, ease: "easeOut" });
      animate(".title", { opacity: [0, 1], y: [30, 0], filter: ["blur(8px)", "blur(0px)"] }, { duration: 0.9, delay: 0.15, ease: "easeOut" });
      animate(".paragraph", { opacity: [0, 1], y: [30, 0], filter: ["blur(4px)", "blur(0px)"] }, { duration: 0.85, delay: 0.3, ease: "easeOut" });
      animate(".form", { opacity: [0, 1], x: [70, 0], filter: ["blur(6px)", "blur(0px)"] }, { duration: 0.9, delay: 0.45, ease: "easeOut" });
      animate(".button-submit", { opacity: [0, 1], y: [24, 0] }, { duration: 0.85, delay: 0.65, ease: "easeOut" });
  
      for (let i = 0; i < 3; i++) {
        animate(`.contact-${i + 1}`, { opacity: [0, 1], x: [-70, 0], filter: ["blur(6px)", "blur(0px)"] }, { duration: 0.85, delay: i * 0.16, ease: "easeOut" });
      }
    }
  }, [animate, isIntersecting])

  const openGmail = () => {
    const payload = {
      fs: "1",
      to: "aburizal853@gmail.com",
      su: "Hello Abu",
      tf: "cm",
    };
    const query = new URLSearchParams(payload).toString();
    window.open(`https://mail.google.com/mail/u/0/?${query}`);
  };

  return (
    <div ref={container} id="contact" className="max-w-6xl mx-auto my-[200px] max-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center w-full">
        <h3 className="tiny-title font-mono text-sm uppercase tracking-widest mb-2 text-center text-cyan-700 dark:text-cyan-400">
          <CyberDecodeText text="// Get In Touch" once={false} />
        </h3>
        <h1 className="title font-bold text-4xl leading-tight text-center mb-4 text-slate-900 dark:text-slate-100">
          {"Let's"} Discuss with{" "}
          <span className="text-shimmer-cyber">
            Me
          </span>
        </h1>
        <p className="paragraph text-center mb-12 max-w-[460px] text-slate-600 dark:text-slate-400 leading-relaxed">
          Whether you have a question or just want to say hi, feel free to reach
          me through the contact below or send the message by filling below form.
        </p>
        <div className="flex w-full gap-x-12 flex-wrap">
          <div className="w-4/12 flex flex-col gap-6">
            <div className="contact-1 flex items-center gap-4 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-5 rounded-xl shadow-[0_10px_25px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_0_25px_-10px_rgba(34,211,238,0.2)] transition-all">
              <div className="bg-gradient-to-br from-cyan-600 to-indigo-600 dark:from-cyan-500 dark:to-indigo-600 w-[56px] h-[56px] shrink-0 grid place-items-center rounded-xl shadow-[0_8px_18px_-4px_rgba(8,145,178,0.4)] dark:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                <FiPhoneCall className="text-white dark:text-slate-950 text-[22px]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">Call Me</div>
                <h6 className="font-semibold text-slate-800 dark:text-slate-200">0812-9832-3639</h6>
              </div>
            </div>
            <div className="contact-2 flex items-center gap-4 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-5 rounded-xl shadow-[0_10px_25px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_0_25px_-10px_rgba(34,211,238,0.2)] transition-all">
              <div className="bg-gradient-to-br from-cyan-600 to-indigo-600 dark:from-cyan-500 dark:to-indigo-600 w-[56px] h-[56px] shrink-0 grid place-items-center rounded-xl shadow-[0_8px_18px_-4px_rgba(8,145,178,0.4)] dark:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                <FiMail className="text-white dark:text-slate-950 text-[22px]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">Email Me</div>
                <h6 className="font-semibold text-slate-800 dark:text-slate-200 truncate">aburizal853@gmail.com</h6>
              </div>
            </div>
            <div className="contact-3 flex items-center gap-4 bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-5 rounded-xl shadow-[0_10px_25px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_0_25px_-10px_rgba(34,211,238,0.2)] transition-all">
              <div className="bg-gradient-to-br from-cyan-600 to-indigo-600 dark:from-cyan-500 dark:to-indigo-600 w-[56px] h-[56px] shrink-0 grid place-items-center rounded-xl shadow-[0_8px_18px_-4px_rgba(8,145,178,0.4)] dark:shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                <MdOutlineMyLocation className="text-white dark:text-slate-950 text-[24px]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">Address</div>
                <h6 className="font-semibold text-slate-800 dark:text-slate-200 leading-tight text-sm">
                  Mulyaharja No. 135, South Bogor West Java Indonesia
                </h6>
              </div>
            </div>
          </div>
          <div className="form flex-1 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
              <input
                placeholder="Name"
                className="px-5 py-3.5 rounded-xl bg-white/90 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 dark:border-cyan-500/25 focus:border-cyan-500 dark:focus:border-cyan-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none shadow-sm dark:shadow-[0_0_20px_-10px_rgba(34,211,238,0.15)] transition-all"
              />
              <input
                placeholder="Email"
                className="px-5 py-3.5 rounded-xl bg-white/90 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 dark:border-cyan-500/25 focus:border-cyan-500 dark:focus:border-cyan-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none shadow-sm dark:shadow-[0_0_20px_-10px_rgba(34,211,238,0.15)] transition-all"
              />
            </div>
            <div className="flex-1">
              <textarea
                placeholder="Message"
                className="w-full h-full min-h-[160px] px-5 py-3.5 rounded-xl bg-white/90 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 dark:border-cyan-500/25 focus:border-cyan-500 dark:focus:border-cyan-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none shadow-sm dark:shadow-[0_0_20px_-10px_rgba(34,211,238,0.15)] transition-all"
              />
            </div>
          </div>
          <div className="button-submit w-full flex justify-end mt-8">
            <button className="px-7 py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 dark:from-cyan-400 dark:to-indigo-500 dark:hover:from-cyan-300 dark:hover:to-indigo-400 rounded-xl text-white dark:text-slate-950 font-bold shadow-[0_10px_25px_-6px_rgba(8,145,178,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(8,145,178,0.6)] dark:shadow-[0_0_25px_rgba(34,211,238,0.35)] dark:hover:shadow-[0_0_35px_rgba(34,211,238,0.55)] cursor-pointer transition-all">
              Submit Message
            </button>
          </div>
        </div>
        {/* <div className="flex justify-center gap-x-8">
          <a
            className="flex items-center justify-center w-[300px] py-5 border border-indigo-800 hover:bg-indigo-800 text-indigo-800 hover:text-white font-semibold no-underline"
            onClick={openGmail}
          >
            Contact Me Via Email
          </a>
          <a
            className="flex items-center justify-center w-[300px] py-5 border border-indigo-800 hover:bg-indigo-800 text-indigo-800 hover:text-white font-semibold no-underline"
            href="https://api.whatsapp.com/send?phone=6281298323639"
            target="_blank"
          >
            Contact Me Via Whatsapp
          </a>
        </div> */}
      </div>
    </div>
  );
};

export default Contact;
