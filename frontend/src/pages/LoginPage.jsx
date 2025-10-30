function LoginPage() {
  return (
    <form class="form-control border-0 d-flex justify-content-center align-items-center vh-100 bg-primary">
      <div class="d-flex justify-content-center align-items-center flex-column gap-4 rounded p-5 shadow w-50 h-50 mx-auto bg-light">
        <h1>Sign in</h1>
        <input type="text" placeholder="E-mail" class="form-control w-50" />
        <input
          type="password"
          placeholder="Password"
          class="form-control w-50"
        />
        <button type="submit" class="btn btn-primary">
          Login
        </button>
      </div>
    </form>
  );
}

export default LoginPage;
