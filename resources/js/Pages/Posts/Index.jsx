import { Head, Link, usePage, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index() {
    const { posts } = usePage().props;

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this post?')) {
            router.delete(`/posts/${id}`);
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Posts
                </h2>
            }
        >
            <Head title="Posts" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">All Posts</h3>
                            <Link href="/posts/create" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                                + New Post
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {posts.length > 0 ? posts.map(post => (
                                <div key={post.id} className="p-4 border rounded shadow">
                                    <h4 className="font-semibold text-gray-800">{post.title}</h4>
                                    <p className="text-gray-700">{post.content}</p>
                                    <div className="mt-2 flex gap-4">
                                        <Link href={`/posts/${post.id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-gray-600">No posts available.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
