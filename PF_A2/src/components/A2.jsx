import './cover.css'

const A2 = () => {
  return (
    <div className="d-flex h-100 text-center text-white bg-dark">
      <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">
        
        <header className="mb-auto">
          <div>
            <h3 className="float-md-start mb-0">Cover</h3>
            <nav className="nav nav-masthead justify-content-center float-md-end">
              <a className="nav-link active" href="#">Home</a>
              <a className="nav-link" href="#">Features</a>
              <a className="nav-link" href="#">Contact</a>
            </nav>
          </div>
        </header>

        <main className="px-3">
          <h1>Cover your page.</h1>
          <p className="lead">
            Cover is a one-page template for building simple and beautiful home pages.
          </p>
          <p className="lead">
            <a href="#" className="btn btn-lg btn-light fw-bold">
              Learn more
            </a>
          </p>
        </main>

        <footer className="mt-auto text-white-50">
          <p>
            Cover template for Bootstrap.
          </p>
        </footer>

      </div>
    </div>
  )
}

export default A2