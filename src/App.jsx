import './App.css'
import Main from './components/Main'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Main/>
      <Header/>
    </div>
  )
}

export default App
