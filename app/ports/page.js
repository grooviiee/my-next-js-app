async function getPosts() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    return data.slice(0, 5);
}

export default async function Postspage() {
    const ports = await getPosts();

    return (
        <div style={{ padding: '20px' }}>
        <h1>서버에서 가져온 게시글 목록</h1>
        <ul>
            {posts.map((post) => (
            <li key={post.id} style={{ marginBottom: '10px' }}>
                <strong>{post.title}</strong>
            </li>
            ))}
        </ul>
        </div>
  );
}