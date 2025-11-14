import { BrowserRouter } from "react-router-dom"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/home.jsx"
import FeedbackForm from "./pages/feedback-form.jsx"
import Comment from "./pages/comments.jsx"
import ErrorBoundary from "./components/ErrorBoundary.jsx"

function App() {

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/feedback-form" element={<FeedbackForm />} />
          <Route path="/feedback/:id" element={<Comment />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App
