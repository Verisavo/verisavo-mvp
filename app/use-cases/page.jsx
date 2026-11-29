import { redirect } from "next/navigation";

/* this page now lives in Resources */
export default function Page() {
  redirect("/resources?tab=cases");
}
