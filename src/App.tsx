import { NavLink, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import NewPost from './pages/NewPost'
import EditPost from './pages/EditPost'
import Preview from './pages/Preview'

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <h1>
          ShareVision <span className="muted">Blog</span>
        </h1>
        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/new">Add New</NavLink>
          <NavLink to="/preview">Preview</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/new" element={<NewPost />} />
          <Route path="/edit/:id" element={<EditPost />} />
          <Route path="/preview" element={<Preview />} />
        </Routes>
      </main>
    </div>
  )
}
