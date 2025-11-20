import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import {
    LayoutDashboard,
    Plus,
    LogOut,
    Menu,
    X,
    Sparkles,
    User,
    ArrowLeft,
    Save,
    FileText,
    CheckCircle2,
    Clock
} from "lucide-react";

export default function EditTask() {
    const { token, logout } = useContext(AuthContext);
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [loading, setLoading] = useState(false);
    const [loadingTask, setLoadingTask] = useState(true);

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "pending",
    });

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const loadTask = async () => {
        setLoadingTask(true);
        try {
            const res = await api.get("/tasks", {
                headers: { Authorization: `Bearer ${token}` },
            });

            const selected = res.data.find((t) => t.id == id);
            if (selected) {
                setTask(selected);
            } else {
                alert("Task not found");
                navigate("/");
            }
        } catch (err) {
            console.error("Failed to load task:", err);
            alert("Failed to load task");
            navigate("/");
        } finally {
            setLoadingTask(false);
        }
    };

    const saveChanges = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put(
                `/tasks/${id}`,
                task,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            navigate("/");
        } catch (err) {
            console.error("Failed to update task:", err);
            alert("Failed to update task");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTask();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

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
                                    <h2 className="text-2xl font-bold text-gray-800">Edit Task</h2>
                                    <p className="text-sm text-gray-500">Update your task details</p>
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
                        <div className="max-w-3xl mx-auto animate-fadeIn">
                            {loadingTask ? (
                                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-10 text-center">
                                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
                                    <p className="mt-4 text-gray-500">Loading task...</p>
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-10">
                                    {/* Back Button */}
                                    <Link
                                        to="/"
                                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors duration-200"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        <span className="font-semibold">Back to Dashboard</span>
                                    </Link>

                                    {/* Form */}
                                    <form onSubmit={saveChanges} className="space-y-6">
                                        {/* Title Input */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                <FileText className="w-4 h-4" />
                                                Task Title
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400 text-lg"
                                                placeholder="Enter task title..."
                                                value={task.title}
                                                onChange={(e) => setTask({ ...task, title: e.target.value })}
                                                required
                                            />
                                        </div>

                                        {/* Description Textarea */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                <FileText className="w-4 h-4" />
                                                Description
                                            </label>
                                            <textarea
                                                className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400 min-h-[200px] resize-none"
                                                placeholder="Enter task description..."
                                                value={task.description}
                                                onChange={(e) =>
                                                    setTask({ ...task, description: e.target.value })
                                                }
                                                required
                                            />
                                        </div>

                                        {/* Status Dropdown */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                                {task.status === "completed" ? (
                                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                                ) : (
                                                    <Clock className="w-4 h-4 text-orange-600" />
                                                )}
                                                Status
                                            </label>
                                            <select
                                                className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:bg-white transition-all duration-300 text-gray-800 text-lg appearance-none cursor-pointer"
                                                value={task.status}
                                                onChange={(e) => setTask({ ...task, status: e.target.value })}
                                                required
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="completed">Completed</option>
                                            </select>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                            >
                                                <Save className="w-5 h-5" />
                                                {loading ? "Saving..." : "Save Changes"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => navigate("/")}
                                                className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-full transition-all duration-300"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
