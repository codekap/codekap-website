export interface ContactDetails {
  phone: string;
  phoneRaw: string;
  emailPrimary: string;
  emailSecondary: string;
  whatsappUrl: string;
  addressCorporate: string;
  addressRegistered: string;
  workingHours: string;
  responseTime: string;
}

export const contactDetails: ContactDetails = {
  phone: "+91 75288 35379",
  phoneRaw: "+917528835379",
  emailPrimary: "info@codekap.in",
  emailSecondary: "codekap8@gmail.com",
  whatsappUrl: "https://wa.me/917528835379",
  addressCorporate: "87C, Third Floor, Peer Muchalla, Zirakpur, Punjab, India",
  addressRegistered: "Munger, Bihar",
  workingHours: "Monday to Saturday (09:00 AM to 06:00 PM IST)",
  responseTime: "Within 24 Hours"
};
