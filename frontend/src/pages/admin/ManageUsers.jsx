
import {
  Users,
  UserRound,
  Building2,
  ShieldCheck,
  Search,
  Ban,
  CheckCircle,
} from 'lucide-react'

function ManageUsers() {
  const users = [
    {
      id: 1,
      name: 'Kasun Perera',
      email: 'kasun@gmail.com',
      role: 'Student',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Nimali Silva',
      email: 'nimali@gmail.com',
      role: 'Student',
      status: 'Active',
    },
    {
      id: 3,
      name: 'ABC Technologies',
      email: 'abc@gmail.com',
      role: 'Company',
      status: 'Active',
    },
    {
      id: 4,
      name: 'Tech Solutions',
      email: 'tech@gmail.com',
      role: 'Company',
      status: 'Inactive',
    },
    {
      id: 5,
      name: 'Admin User',
      email: 'admin@smartjob.com',
      role: 'Admin',
      status: 'Active',
    },
  ]

  const statusStyles = {
    Active: 'bg-green-100 text-green-700',
    Inactive: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Manage Users
          </h1>
          <p className="text-slate-500 mt-2">
            View and manage registered platform users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 text-sm">Total Users</p>
              <Users className="text-blue-600" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mt-3">05</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 text-sm">Students</p>
              <UserRound className="text-green-600" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mt-3">02</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 text-sm">Companies</p>
              <Building2 className="text-purple-600" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mt-3">02</h2>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              All Users
            </h2>

            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search users..."
                className="border border-slate-300 rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-slate-500 text-sm">
                  <th className="py-4 px-3">User</th>
                  <th className="py-4 px-3">Role</th>
                  <th className="py-4 px-3">Status</th>
                  <th className="py-4 px-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="py-4 px-3">
                      <p className="font-medium text-slate-800">
                        {user.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {user.email}
                      </p>
                    </td>

                    <td className="py-4 px-3 text-slate-600">
                      {user.role}
                    </td>

                    <td className="py-4 px-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[user.status]}`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="py-4 px-3">
                      {user.status === 'Active' ? (
                        <button className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm font-medium">
                          <Ban size={16} />
                          Deactivate
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 text-green-600 hover:text-green-800 text-sm font-medium">
                          <CheckCircle size={16} />
                          Activate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  )
}

export default ManageUsers
