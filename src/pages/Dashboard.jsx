import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { useNavigate, Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Plus,
    LogOut,
    Edit3,
    Trash2,
    CheckCircle2,
    Clock,
    Menu,
    X,
    Sparkles,
    User
} from "lucide-react";

export default function Dashboard() {
    const { token, logout } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    // Fetch tasks
    const loadTasks = async () => {
        try {
            const res = await api.get("/tasks", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to load tasks:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDelete = async (taskId) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                await api.delete(`/tasks/${taskId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                loadTasks();
            } catch (err) {
                console.error("Failed to delete task:", err);
            }
        }
    };

    const pendingTasks = tasks.filter((t) => t.status === "pending").length;
    const completedTasks = tasks.filter((t) => t.status === "completed").length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside
                    className={`bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transition-all duration-300 ease-in-out ${
                        sidebarOpen ? "w-64" : "w-20"
                    } flex flex-col shadow-2xl relative z-20`}
                >
                    {/* Sidebar Header */}
                    <div className="p-6 border-b border-slate-700/50">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                {sidebarOpen && (
                                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                        TaskFlow
                                    </h1>
                                )}
                            </div>
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors duration-200 lg:hidden"
                            >
                                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        <Link
                            to="/"
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                location.pathname === "/"
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                            }`}
                        >
                            <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span className="font-semibold">Dashboard</span>}
                        </Link>

                        <Link
                            to="/add"
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                location.pathname === "/add"
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                            }`}
                        >
                            <Plus className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span className="font-semibold">New Task</span>}
                        </Link>
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="p-4 border-t border-slate-700/50">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-red-600/20 hover:text-red-400 transition-all duration-200"
                        >
                            <LogOut className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span className="font-semibold">Logout</span>}
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Top Navbar */}
                    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setSidebarOpen(!sidebarOpen)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 hidden lg:block"
                                >
                                    <Menu className="w-5 h-5 text-gray-700" />
                                </button>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800">My Tasks</h2>
                                    <p className="text-sm text-gray-500">Manage and track your tasks</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                                    <User className="w-4 h-4 text-gray-600" />
                                    <span className="text-sm font-medium text-gray-700">Account</span>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Content Area */}
                    <main className="flex-1 overflow-y-auto p-8">
                        <div className="max-w-7xl mx-auto">
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fadeIn">
                                <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Total Tasks</p>
                                            <p className="text-3xl font-bold text-gray-800 mt-2">{tasks.length}</p>
                                        </div>
                                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                            <LayoutDashboard className="w-6 h-6 text-blue-600" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Pending</p>
                                            <p className="text-3xl font-bold text-orange-600 mt-2">{pendingTasks}</p>
                                        </div>
                                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <Clock className="w-6 h-6 text-orange-600" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Completed</p>
                                            <p className="text-3xl font-bold text-green-600 mt-2">{completedTasks}</p>
                                        </div>
                                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tasks Grid */}
                            {loading ? (
                                <div className="text-center py-12">
                                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
                                    <p className="mt-4 text-gray-500">Loading tasks...</p>
                                </div>
                            ) : tasks.length === 0 ? (
                                <div className="text-center py-16 bg-white rounded-2xl shadow-xl border border-gray-100">
                                    <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No tasks yet</h3>
                                    <p className="text-gray-500 mb-6">Get started by creating your first task</p>
                                    <Link
                                        to="/add"
                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                                    >
                                        <Plus className="w-5 h-5" />
                                        Create Task
                                    </Link>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {tasks.map((task, index) => (
                                        <div
                                            key={task.id}
                                            className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <h3 className="text-xl font-bold text-gray-800 pr-4">{task.title}</h3>
                                                <span
                                                    className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
                                                        task.status === "completed"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-orange-100 text-orange-700"
                                                    }`}
                                                >
                                                    {task.status === "completed" ? (
                                                        <div className="flex items-center gap-1">
                                                            <CheckCircle2 className="w-3 h-3" />
                                                            Completed
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            Pending
                                                        </div>
                                                    )}
                                                </span>
                                            </div>

                                            <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">{task.description}</p>

                                            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                                                <button
                                                    onClick={() => navigate(`/edit/${task.id}`)}
                                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 font-semibold transition-all duration-200"
                                                >
                                                    <Edit3 className="w-4 h-4" />
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(task.id)}
                                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 font-semibold transition-all duration-200"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
