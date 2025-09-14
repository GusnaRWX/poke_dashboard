'use client'
import { Layout } from "@/components/layout/layout";
import Image from "next/image";
import { LOGO } from "@/lib/constants";

export default function Home() {
  return (
    <Layout
     breadcrumbs={[
      {
        name: 'Home',
        target: '/'
      }
     ]}
    >
      <div className="bg-card m-4 p-8 rounded-lg flex flex-col items-center justify-center">
        <Image
         src={LOGO}
         alt="logo"
         width={200}
         height={200}
        />
        <p className="text-foreground text-xl">Welcome Back, Admin</p>
      </div>
    </Layout>

  );
}
