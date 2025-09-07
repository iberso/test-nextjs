import styles from "./postPage.module.css";
import ViewUserButton from "../components/viewUserButton";
import CardList from "../components/CardList";

const baseUrl = "https://jsonplaceholder.typicode.com/posts";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const Posts = async () => {
  const res = await fetch(baseUrl,{
    cache: 'no-store'
  });

  const posts: Post[] = await res.json();

    return (
    <>
      <h1 className="text-fuchsia-500">Posts Page</h1>
      {posts.map((post) => (
        <CardList key={post.id} child={ 
          <>
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.body}</p>
            <ViewUserButton userId={post.id} />
          </>
          }>
        </CardList>
      ))}
    </>
  );
};

export default Posts;