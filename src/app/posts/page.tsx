"use client";
import { useEffect, useState } from "react";
import PostItem from "../components/post-item/post-item";
import { IPost } from "../components/post-item/post.interface";
import axiosInstance from "../utils/api-utils";
import { apiEndpoints } from "../utils/api-endpoints";
import { Input, Pagination, Title } from "@mantine/core";

export default function PostsList() {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);

  const [totalRecords, setTotalRecords] = useState(
    Math.ceil(posts.length / 10)
  );

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const response = await axiosInstance.get(apiEndpoints.posts);
        const data = response.data;
        setTotalRecords(data.length);
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);
  const startItem = (currentPage - 1) * 10 + 1;
  const endItem = currentPage * 10;

  const searchPosts = (query: string) => {
    const filteredPosts = posts.filter((post) =>
      post.title.toLowerCase().includes(query.toLowerCase())
    );
    setPosts(filteredPosts);
  };

  const onKeydownSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === "Backspace") {
      searchPosts(event.currentTarget.value);
    }

    if (event.key === "Backspace" && event.currentTarget.value === "") {
      setPosts(posts);
    }
  };

  return (
    <div className="w-full max-h-screen mx-auto p-4">
      <div>
        <Title order={2} mb="md">
          Posts
        </Title>
      </div>

      <div className="w-full mb-4">
        <Input
          placeholder="Search posts..."
          onChange={(event) => {
            searchPosts(event.target.value);
          }}
          onKeyDown={onKeydownSearch}
        />
      </div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-3 gap-10">
          {posts.length === 0 && (
            <div className="w-full mx-auto p-10">
              <p>No posts available</p>
            </div>
          )}
          {posts.slice(startItem - 1, endItem - 1).map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      )}
      <Pagination
        total={totalRecords}
        onChange={(page) => {
          setCurrentPage(page);
        }}
      />
    </div>
  );
}
