import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { RoomsPage } from "./pages/RoomsPage";
import { BookingsPage } from "./pages/BookingsPage";

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow-sm border-b">
                    <div className="max-w-6xl mx-auto px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex space-x-8">
                                <Link to="/" className="text-xl font-bold text-gray-900">
                                    Gammadda
                                </Link>
                                <Link to="/rooms" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                    Rooms
                                </Link>
                                <Link to="/bookings" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                                    Bookings
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={<RoomsPage />} />
                    <Route path="/rooms" element={<RoomsPage />} />
                    <Route path="/bookings" element={<BookingsPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
