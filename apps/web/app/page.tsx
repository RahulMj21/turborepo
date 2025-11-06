import Image from "next/image";
import { Card } from "@repo/ui/card";
import { Gradient } from "@repo/ui/gradient";
import { TurborepoLogo } from "@repo/ui/turborepo-logo";
import { cn } from "@repo/ui/lib/utils";
import { Button } from "@repo/ui/button";

export default function Page() {
  return (
    <main className={"flex flex-col items-center min-h-screen p-8 gap-5"}>
      Web App
      <Button variant="default" className={cn("w-full", true && "bg-red-600")}>
        Testing
      </Button>
      <Button variant="secondary">Testing</Button>
    </main>
  );
}
