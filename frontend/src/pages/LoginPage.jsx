function LoginPage() {
  return (
    <form className=" border-0 d-flex justify-content-center align-items-center vh-100 bg-primary">
      <div className="d-flex justify-content-center align-items-center flex-column gap-3 rounded p-5 shadow-lg w-25 h-50 mx-auto bg-light">
        <h1 className="mb-5">Sign in</h1>
        <input
          type="text"
          placeholder="E-mail"
          className="form-control w-100"
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control w-100"
        />
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </div>
    </form>
  );
}

export default LoginPage;
