/**
 * Governance portraits — General Body and Board of Management.
 *
 * Source: LAYA's shared "Info for website – Governance" Drive folder
 * (December 2026). Each photo was cropped to a 1:1 head-and-shoulders frame
 * and resized to 480×480 for the roster cards.
 *
 * Keys match the `photo` field on `governance.generalBody` in
 * `src/content/about.ts`. A member without a key here renders initials.
 */
import brindaPancholi from "@/assets/governance/brinda-pancholi.jpg";
import deviPrasad from "@/assets/governance/devi-prasad.jpg";
import dvrMurthy from "@/assets/governance/dvr-murthy.jpg";
import lataNarayan from "@/assets/governance/lata-narayan.jpg";
import maniMistryElavia from "@/assets/governance/mani-mistry-elavia.jpg";
import nandiniNarula from "@/assets/governance/nandini-narula.jpg";
import pallaviChaman from "@/assets/governance/pallavi-chaman.jpg";
import ramaNandanavanam from "@/assets/governance/rama-nandanavanam.jpg";
import riteshKhunyakari from "@/assets/governance/ritesh-khunyakari.jpg";
import sanjayKhatua from "@/assets/governance/sanjay-khatua.jpg";
import shabnamPatel from "@/assets/governance/shabnam-patel.jpg";
import walterMendoza from "@/assets/governance/walter-mendoza.jpg";

export const GOVERNANCE_PHOTOS: Record<string, string> = {
  "brinda-pancholi": brindaPancholi,
  "devi-prasad": deviPrasad,
  "dvr-murthy": dvrMurthy,
  "lata-narayan": lataNarayan,
  "mani-mistry-elavia": maniMistryElavia,
  "nandini-narula": nandiniNarula,
  "pallavi-chaman": pallaviChaman,
  "rama-nandanavanam": ramaNandanavanam,
  "ritesh-khunyakari": riteshKhunyakari,
  "sanjay-khatua": sanjayKhatua,
  "shabnam-patel": shabnamPatel,
  "walter-mendoza": walterMendoza,
};
