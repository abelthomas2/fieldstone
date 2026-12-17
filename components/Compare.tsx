import { DataTable } from "./DataTable";
import { compare } from "@/content/home";

/** The homepage comparison: voicemail, a live answering service and Fieldstone. */
export function Compare() {
  return (
    <>
      <DataTable table={compare.table} />
      <p className="after-block">{compare.note}</p>
    </>
  );
}
