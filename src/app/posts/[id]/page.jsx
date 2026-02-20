export default async function Page({ params }) {
    const { id } = await params;
    const response = await fetch(`https://dummyjson.com/post/${id}`);
    const data = await response.json();

    return (
        <div className="text-center pt-12">
            <h1 className="text-3xl font-bold mb-8">{data.title}</h1>
            <div className="leading-relaxed text-lg">
                <p>{data.body}</p>
            </div>
        </div>
    );
}