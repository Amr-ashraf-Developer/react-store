import { useEffect ,useState } from "react";
import { MessageCircle, ThumbsUp } from "lucide-react";

interface Blog {
  id: number;
  title: string;
  author: string;
  likes: number;
  comments: string[];
}

const PopularBlogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>(() => {
    const savedBlogs = localStorage.getItem("blogs");

    return savedBlogs
      ? JSON.parse(savedBlogs)
      : [
          {
            id: 1,
            title: "My Amazing Blog Title 1",
            author: "Jordan",
            likes: 142,
            comments: [],
          },
          {
            id: 2,
            title: "My Amazing Blog Title 2",
            author: "John",
            likes: 153,
            comments: [],
          },
          {
            id: 3,
            title: "My Amazing Blog Title 3",
            author: "Mo",
            likes: 50,
            comments: [],
          },
        ];
  });


  const [commentInputs, setCommentInputs] = useState<{
    [key: number]: string;
  }>({});

  useEffect(()=>{
    localStorage.setItem("blogs",JSON.stringify(blogs));
  },[blogs])

  const handleLike = (id: number) => {
    setBlogs((prevBlogs) =>
      prevBlogs.map((blog) =>
        blog.id === id
          ? { ...blog, likes: blog.likes + 1 }
          : blog
      )
    );
  };

  const handleComment = (id: number) => {
    const text = commentInputs[id];

    if (!text?.trim()) return;

    setBlogs((prevBlogs) =>
      prevBlogs.map((blog) =>
        blog.id === id
          ? {
              ...blog,
              comments: [...blog.comments, text],
            }
          : blog
      )
    );

    setCommentInputs((prev) => ({
      ...prev,
      [id]: "",
    }));
  };

  return (
    <div className="bg-white p-5 w-[23rem] mt-4 border ml-5 rounded">
      <h2 className="text-xl font-bold mb-5">
        Popular Blogs
      </h2>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.id} className="mb-4">
            <div className="flex justify-between items-center">
              <span className="font-bold mb-2">
                {blog.title}
              </span>
            </div>

            <span className="text-gray-400">
              {blog.author}
            </span>

            <div className="flex items-center mt-2">
              {/* Comments */}
              <MessageCircle size={16} />

              <span className="text-gray-500 mr-5 ml-1">
                {blog.comments.length}
              </span>

              {/* Like */}
              <ThumbsUp
                className="cursor-pointer"
                onClick={() => handleLike(blog.id)}
                size={16}
              />

              <span className="text-gray-500 mr-2 ml-2">
                {blog.likes}
              </span>

              {/* Input */}
              <input
                className="border px-2 py-1 w-24"
                value={commentInputs[blog.id] || ""}
                onChange={(e) =>
                  setCommentInputs((prev) => ({
                    ...prev,
                    [blog.id]: e.target.value,
                  }))
                }
              />

              {/* Button */}
              <button
                className="bg-blue-500 text-white px-2 py-1 ml-2"
                onClick={() => handleComment(blog.id)}
              >
                Add Comment
              </button>
            </div>

            {/* Comments List */}
            {blog.comments.map((comment, index) => (
              <p key={index} className="mt-2">
                {comment}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PopularBlogs;