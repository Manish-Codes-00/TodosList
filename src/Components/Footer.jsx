import { Link } from "react-router-dom"

const Footer = () => {
  let footerStyle={
    width:"100%",
  }
  return (
    <footer className='bg-dark text-light py-3 text-center my-3' style={footerStyle}>
      <div className='text-center'>
      Copyright &copy; {new Date().getFullYear()} | <Link to="https://github.com/Manish-Codes-00/">Github</Link> | <Link to="https://www.linkedin.com/in/manish-124103207">LinkedIn</Link>
      </div>
    </footer>
  )
}

export default Footer
