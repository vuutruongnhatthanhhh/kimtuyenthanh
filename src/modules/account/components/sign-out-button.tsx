"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { useSignOut } from "./use-sign-out";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button variant="outline" disabled={pending}>
      <LogOut className="size-4" aria-hidden="true" />
      {pending ? "Đang đăng xuất…" : "Đăng xuất"}
    </Button>
  );
}

export function SignOutButton() {
  const signOut = useSignOut();
  return <form action={signOut}><Submit /></form>;
}
