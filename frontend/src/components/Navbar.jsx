import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-8">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="font-bold text-xl">CCMS</div>
        <div className="flex space-x-4">
          <Link to="/" className="text-gray-600 hover:text-gray-800">Home</Link>
          <Link to="/status" className="text-gray-600 hover:text-gray-800">API Status</Link>
          <Link to="/complaint" className="text-gray-600 hover:text-gray-800">Post Complaint</Link>
          <Link to="/complaint-history" className="text-gray-600 hover:text-gray-800">Complaint History</Link>
        </div>
      </div>
    </nav>
  )
}
