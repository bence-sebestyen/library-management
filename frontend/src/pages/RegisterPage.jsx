function RegisterPage() {
  function handleSubmit() {}

  return (
    <form
      className="border-0 d-flex justify-content-center align-items-center vh-100 bg-primary"
      onSubmit={handleSubmit}
    >
      <div className="d-flex justify-content-center align-items-center flex-column gap-4 rounded p-5 shadow-lg w-25 h-75 mx-auto bg-light">
        <h1 className="mb-4">Sign up</h1>
        <div className="d-flex gap-3">
          <input
            type="text"
            placeholder="First name"
            className="form-control w-50"
          />
          <input
            type="text"
            placeholder="Last name"
            className="form-control w-50"
          />
        </div>
        <input
          type="text"
          placeholder="Username"
          className="form-control w-100"
        />
        <input
          type="email"
          placeholder="E-mail"
          className="form-control w-100"
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control w-100"
        />
        <button type="submit" className="btn btn-primary w-100 mb-4">
          Sign up
        </button>
        <label>
          Already have an account? <a href="/login">Sign in</a>
        </label>
      </div>
    </form>
  );
}

export default RegisterPage;
