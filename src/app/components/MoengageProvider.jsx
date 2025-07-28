"use client";
import moengage from "@moengage/web-sdk";
import { useEffect } from "react";

export default function MoengageProvider() {
  useEffect(() => {
    moengage.initialize({
      app_id: 'L0SICY0G2AR1NYL4FZN3KXJP',
      debug_logs: 1,
      enableSPA: true,
      cluster: 'DC_4'
    });
  }, []);
  return null;
}