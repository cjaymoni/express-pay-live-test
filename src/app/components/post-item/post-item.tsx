import { Button, Card, Group, Text } from "@mantine/core";
import { IPost } from "./post.interface";
import Image from "next/image";
import Link from "next/link";

export default function PostItem({ post }: { post: IPost }) {
  return (
    <Card shadow="sm" padding="lg" radius="sm" withBorder>
      <Card.Section className="relative h-40">
        <Image
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
          fill
          alt="Norway"
        />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{post.title}</Text>
      </Group>

      <Text size="sm" c="dimmed">
        {post.body.slice(0, 50)}...
      </Text>

      <Link href={`/posts/${post.id}`}>
        <Button color="blue" fullWidth mt="md" radius="md">
          View more
        </Button>
      </Link>
    </Card>
  );
}
