import { Button } from "@mantine/core";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to ExpressPay</h1>

      <Link href="/posts" className="mt-8">
        <Button variant="outline">Go to posts</Button>
      </Link>
      <p className="mt-4 text-lg">
        Your one-stop solution for seamless payments.
      </p>
    </main>
  );
}
