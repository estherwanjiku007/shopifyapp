"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle");

  const footerLinks = [
    { id: 1, name: "Catalog", href: "/collections/all" },
    { id: 2, name: "Standard", href: "/collections/standard" },
    { id: 3, name: "Show catalog variations", href: "/collections/show-color-variations" },
  ];

  const social = [
    { id: 1, icon: <FaFacebookF />, href: "https://facebook.com/ctrecruiting", label: "Facebook" },
    { id: 2, icon: <FaTiktok />, href: "https://tiktok.com/ctrecruiting", label: "TikTok" },
    { id: 3, icon: <FaInstagram />, href: "https://instagram.com/ctrecruiting", label: "Instagram" },
    { id: 4, icon: <FaYoutube />, href: "https://youtube.com/ctrecruiting", label: "YouTube" },
    { id: 5, icon: <FaTwitter />, href: "https://x.com/ctrecruiting", label: "X" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    try {
      // replace this with your real newsletter API endpoint
      await new Promise((res) => setTimeout(res, 700));
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <footer className="bg-slate-900 text-slate-100 px-6 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Links column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick links</h3>
            <ul className="space-y-2">
              {footerLinks.map((l) => (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-white mb-2">Follow us</h4>
              <div className="flex items-center gap-3">
                {social.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors"
                  >
                    <span className="text-white text-sm">{s.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* About column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">About CTRECRUITING</h3>
            <p className="text-slate-300 mb-3">
              Looking for a reliable place to buy or sell cardigans? CTRECRUITING connects trusted distributors,
              handles payments and shipping so you can focus on great products.
            </p>

            <p className="text-slate-400 text-sm">Support: <Link href="mailto:hello@ctrecruiting.com" className="text-sky-300">hello@ctrecruiting.com</Link></p>
          </div>

          {/* Newsletter column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-slate-300 mb-4 text-sm">Subscribe for new arrivals, offers and updates.</p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full sm:flex-1 px-3 py-2 rounded-md bg-white/5 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-sky-600 hover:bg-sky-700 transition-colors text-white font-semibold"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Subscribe"}
              </button>
            </form>

            {status === "success" && <p className="mt-3 text-sm text-green-400">Thanks — you’re subscribed!</p>}
            {status === "error" && <p className="mt-3 text-sm text-rose-400">Something went wrong. Try again.</p>}

            <div className="mt-6 text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} CTRECRUITING. All rights reserved.</p>
            </div>
          </div>
        </div>

        {/* bottom legal / links */}
        <div className="mt-8 border-t border-slate-800 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-slate-500 text-sm">Made with ❤️ • Built for reliability</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="text-slate-400 hover:text-white text-sm">Terms</Link>
            <Link href="/privacy" className="text-slate-400 hover:text-white text-sm">Privacy</Link>
            <Link href="/contact" className="text-slate-400 hover:text-white text-sm">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// import Link from "next/link";
// import React from "react";
// import { IconType } from "react-icons";
// import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
// import { FaX } from "react-icons/fa6";

// export interface FooterLinks{
//     id:number;
//     name:string;
//     value:string
// }

// export interface FooterSocialMediaLinks{
//     id:number;
//     icon:IconType,
//     link:string;
//     value:string
// }

// export default function Footer(){
//     const footerLinks:FooterLinks[]=[
//         {
//             id:1,
//             name:"catalog",
//             value:"catalog"
//         },
//         {
//             id:2,
//             name:"Standard",
//             value:"Standard"
//         },
//         {
//             id:3,
//             name:"Show Catalog Variations",
//             value:"Show Catalog Variations"
//         },
//     ]
//     const socialMediaLinks:FooterSocialMediaLinks[]=[
//         {
//             id:1,
//             icon:FaFacebook,
//             link:"https://facebook.com/ctrecruiting",
//             value:"facebook"
//         },
//         {
//             id:2,
//             icon:FaTiktok,
//             link:"https://tiktok.com/ctrecruiting",
//             value:"facebook"
//         },
//         {
//             id:3,
//             icon:FaInstagram,
//             link:"https://instagram.com/ctrecruiting",
//             value:"facebook"
//         },
//         {
//             id:4,
//             icon:FaYoutube,
//             link:"https://youtube.com/ctrecruiting",
//             value:"youtube"
//         },
//         {
//             id:5,
//             icon:FaX,
//             link:"https://X.com/ctrecruiting",
//             value:"youtube"
//         }
//     ]
//     return (
//         <div className="w-full h-full flex flex-col sm:flex-col md:flex-row lg:flex-row space-y-2 lg:space-x-2 md:space-x-2">
//             <div className="w-full h-full flex flex-col sm:w-full md:[20%] lg:w-[20%]">
//                 <h4 className="text-gray-700 font-medium">Quick links</h4>
//                 {footerLinks.map((footerLink)=>
//                    <div className="w-full h-full" key={footerLink.id}>
//                       <Link href={`/collections/${footerLink.value}`} className=" hover:text-blue-500 text-gray-700 font-medium">{footerLink.name}</Link>
//                    </div>)}
//                 <div className="w-full h-full flex flex-row space-x-2">
//                     {socialMediaLinks.map((socialMediaLink)=>{
//                     const Icon=socialMediaLink.icon
//                     return (
//                         <div key={socialMediaLink.id} className=" flex flex-col space-x-2 items-between justify-between">
//                             <Link className="text-gray-500 hover:text-blue-500" href={socialMediaLink.link}>{socialMediaLink.value}</Link>
//                             <Icon className="w-6 h-6 text-blue-500"/>
//                         </div>
//                     )
                    
//                 })}
//                 </div>
//             </div>
//             <div className=" w-full h-full sm:w-full md:w-[20%] lg:w-[20%] items-center justify-center">
//              <p>Looking for a reliable place to sell to purchase a cardigan ct recruting is here to save your day</p>
//              <p>With in built payments and direct shipping we deliver our items on time through trusted distributors</p>
//             </div>
//             <div className="w-full h-full sm:w-full md:w-[60%] lg:w-[60%] flex flex-col space-x-2">
//                  <div className="w-full h-full flex flex-col">
//                     <h4 className="text-gray-900">Newsletter</h4>
//                     <div className="w-full h-full flex flex-row">
//                          <input className="w-[80%] h-8 rounded-lg"/>
//                          <button className="bg-blue-500 rounded-xl hover:bg-blue-700 ">SUBMIT</button>
//                     </div>
//                  </div>
//             </div>
//         </div>
//     )
// }