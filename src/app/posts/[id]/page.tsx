"use client";

import { IPost } from "@/app/components/post-item/post.interface";
import { apiEndpoints } from "@/app/utils/api-endpoints";
import axiosInstance from "@/app/utils/api-utils";
import { Title } from "@mantine/core";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PostDetailsPage({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const [pageDetails, setPageDetails] = useState<null | IPost>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPostDetails = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(
        `${apiEndpoints.posts}/${params.id}`
      );
      setPageDetails(response.data);
    } catch (error) {
      console.error("Error fetching post details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [params.id]);

  return (
    <div className="w-full mx-auto p-10 space-y-10">
      <div className="w-full mx-auto ">
        <Title className="" order={2}>
          Post Details for Post ID: {params.id}
        </Title>
      </div>
      <div>
        {isLoading && <p>Loading...</p>}
        {pageDetails ? (
          <div className="w-full max-w-2xl mx-auto p-6 border rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">{pageDetails.title}</h2>
            <p className="text-gray-700">{pageDetails.body}</p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <Link href="/posts" className="text-blue-500 hover:underline">
        Back to Posts
      </Link>
    </div>
  );
}
