/**
 * Service codes exactly as tagged on products in the Odoo instance
 * (bharatlaundary.com). Rename in Admin → Catalog if a label is off.
 */
export const SERVICE_DEFS: {
  code: string;
  name: string;
  description: string;
  tat: string;
}[] = [
  { code: "WI", name: "Wash & Iron", description: "Machine wash plus crisp steam pressing", tat: "48 hrs" },
  { code: "WF", name: "Wash & Fold", description: "Everyday laundry, washed and neatly folded", tat: "48 hrs" },
  { code: "DC", name: "Dry Cleaning", description: "Delicate fabrics, ethnic and formal wear", tat: "72 hrs" },
  { code: "SI", name: "Steam Iron", description: "Pressing only, per garment", tat: "24 hrs" },
  { code: "PL", name: "Plain Laundry", description: "Plain wash service", tat: "48 hrs" },
  { code: "RW", name: "Rewash", description: "Complimentary rewash", tat: "24 hrs" },
  { code: "SP", name: "Saree Polish", description: "Saree polishing and finishing", tat: "96 hrs" },
  { code: "ST", name: "Starch & Iron", description: "Starching plus pressing", tat: "48 hrs" },
  { code: "AD", name: "Add Ons", description: "Antiseptic wash, fabric softener and extras", tat: "—" },
];

export function serviceName(code: string): string {
  return SERVICE_DEFS.find((s) => s.code === code)?.name ?? code;
}
