function LoginPage() {
  return (
    <form class=" border-0 d-flex justify-content-center align-items-center vh-100 bg-primary">
      <div class="d-flex justify-content-center align-items-center flex-column gap-3 rounded p-5 shadow-lg w-25 h-50 mx-auto bg-light">
        <h1 className="mb-5">Sign in</h1>
        <input type="text" placeholder="E-mail" class="form-control w-100" />
        <input
          type="password"
          placeholder="Password"
          class="form-control w-100"
        />
        <button type="submit" class="btn btn-primary w-100">
          Login
        </button>
      </div>
    </form>
  );
}

export default LoginPage;
