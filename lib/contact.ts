/** Contact details shown on /contact. Copied from https://361dc.com/contact/ on 2026-11-30. */

export const CONTACT_EMAIL = "enquiry@361dc.com";

export const MAIN_PHONE = { display: "+65 6515 7906", tel: "+6565157906" };

export const SUPPORT_HOURS = { days: "Monday to Friday", hours: "8:30am to 6:30pm" };

export type Office = {
  name: string;
  address: string[];
  phone: { display: string; tel: string };
};

export const OFFICES: Office[] = [
  {
    name: "Head Office (Singapore)",
    address: ["143 Cecil Street", "#017-04 GB Building", "Singapore 069542"],
    phone: { display: "+65 6515 7906", tel: "+6565157906" },
  },
  {
    name: "Tai Seng Office (Singapore)",
    address: ["5 Harper Road", "#04-01A", "Singapore 369673"],
    phone: { display: "+65 6515 7906", tel: "+6565157906" },
  },
  {
    name: "JB Office",
    address: ["67 Jalan Nibong, Taman Melodies", "80250 Johor Bahru, Johor"],
    phone: { display: "+60 07-338 3537", tel: "+6073383537" },
  },
  {
    name: "KL Office",
    address: ["26-3, Jalan Kuchai Maju 10, Kuchai Entrepreneurs Park", "Jalan Kuchai Lama, 58200 Kuala Lumpur"],
    phone: { display: "+60 012-721 9013", tel: "+60127219013" },
  },
];
