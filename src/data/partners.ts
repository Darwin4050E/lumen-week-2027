import aiaaEspol from "../assets/partners/aiaa-espol.png";
import airos from "../assets/partners/airos.png";
import astrociencias from "../assets/partners/astrociencias-ecuador.png";
import awsUserGroup from "../assets/partners/aws-user-group-ecuador.png";
import ciap from "../assets/partners/ciap.png";
import gdgGuayaquil from "../assets/partners/gdg-guayaquil.png";
import ieeeAess from "../assets/partners/ieee-aess.png";
import ieeeComputerSociety from "../assets/partners/ieee-computer-society.png";
import ieeeComsoc from "../assets/partners/ieee-comsoc.png";
import ieeeEspol from "../assets/partners/ieee-espol.png";
import ieeeIas from "../assets/partners/ieee-ias.png";
import ieeePes from "../assets/partners/ieee-pes.png";
import ieeeSeccionEcuador from "../assets/partners/ieee-seccion-ecuador.png";
import ieeeWie from "../assets/partners/ieee-wie.png";
import instinto from "../assets/partners/instinto.png";
import kokoa from "../assets/partners/kokoa.png";
import niot from "../assets/partners/niot.png";
import phycom from "../assets/partners/phycom.png";
import robota from "../assets/partners/robota.png";
import telconet from "../assets/partners/telconet.png";

/** `light`: casilla blanca para logos oscuros. `dark`: casilla medianoche para logos blancos. */
export interface Partner {
  name: string;
  logo: ImageMetadata;
  tone: "light" | "dark";
}

export const chapters: Partner[] = [
  { name: "IEEE ESPOL", logo: ieeeEspol, tone: "light" },
  { name: "IEEE ComSoc", logo: ieeeComsoc, tone: "light" },
  { name: "IEEE IAS", logo: ieeeIas, tone: "light" },
  { name: "IEEE PES", logo: ieeePes, tone: "light" },
  { name: "IEEE AESS", logo: ieeeAess, tone: "dark" },
  { name: "AIAA ESPOL", logo: aiaaEspol, tone: "light" },
  { name: "IEEE Computer Society", logo: ieeeComputerSociety, tone: "dark" },
  { name: "IEEE WIE", logo: ieeeWie, tone: "light" },
];

export const clubs: Partner[] = [
  { name: "Robota", logo: robota, tone: "light" },
  { name: "AIROS", logo: airos, tone: "light" },
  { name: "Kokoa", logo: kokoa, tone: "light" },
  { name: "Phycom", logo: phycom, tone: "light" },
  { name: "NIOT", logo: niot, tone: "light" },
  { name: "CIAP", logo: ciap, tone: "light" },
];

export const officialSponsor: Partner = { name: "Telconet", logo: telconet, tone: "light" };
export const foodPartner: Partner = { name: "Instinto", logo: instinto, tone: "light" };

export const auspiciantes: Partner[] = [
  { name: "AWS User Group Ecuador", logo: awsUserGroup, tone: "dark" },
  { name: "GDG Guayaquil", logo: gdgGuayaquil, tone: "light" },
  { name: "Astrociencias Ecuador", logo: astrociencias, tone: "light" },
  { name: "IEEE Sección Ecuador", logo: ieeeSeccionEcuador, tone: "light" },
];
