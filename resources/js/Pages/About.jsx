import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function About({ appVersion, author }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    About
                </h2>
            }
        >
            <Head title="About" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8 bg-white shadow sm:rounded-lg p-6">
                    <h3 className="text-lg font-bold text-gray-900">About This App</h3>
                    <p className="mt-4 text-gray-700">
                        This application is built with Laravel {appVersion} and React using Inertia.js.
                    </p>
                    <p className="mt-2 text-gray-700">
                        Developed by: <strong>{author}</strong>
                    </p>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
