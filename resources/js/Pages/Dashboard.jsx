import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const { auth, total_users, active_sessions } = usePage().props;
    console.log('active_sessions: ', active_sessions);

    const now = new Date().toLocaleString();

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-6">

                    {/* Welcome Card */}
                    <div className="bg-white shadow sm:rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900">Welcome back, {auth.user.name}!</h3>
                        <p className="mt-2 text-sm text-gray-600">Current time: {now}</p>
                    </div>

                    {/* Stats Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white shadow sm:rounded-lg p-6">
                            <h4 className="text-sm font-medium text-gray-500">Total Users</h4>
                            <p className="mt-1 text-2xl font-semibold text-gray-900">{total_users || 0}</p>
                        </div>

                        <div className="bg-white shadow sm:rounded-lg p-6">
                            <h4 className="text-sm font-medium text-gray-500">Active Sessions</h4>
                            <p className="mt-1 text-2xl font-semibold text-gray-900">{active_sessions || 0}</p>
                        </div>

                        <div className="bg-white shadow sm:rounded-lg p-6">
                            <h4 className="text-sm font-medium text-gray-500">New Messages</h4>
                            <p className="mt-1 text-2xl font-semibold text-gray-900">12</p>
                        </div>
                    </div>

                    {/* You can add more sections below */}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
