const handleLogin = async (formData) => {
  try {
    setLoading(true);
    setError("");

    const data = await login(formData);

    setUser(data.user);

    navigate("/");
  } catch (err) {
    setError(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};

const handleRegister = async (formData) => {
  try {
    setLoading(true);
    setError("");

    const data = await register(formData);

    setUser(data.user);

    navigate("/");
  } catch (err) {
    setError(err.message || "Register failed");
  } finally {
    setLoading(false);
  }
};

const handleGetMe = async () => {
  try {
    const data = await getMe();

    setUser(data.user);
  } catch (err) {
    setError(err.message);
  }
};

const handleLogout = async () => {
  await logout();

  setUser(null);

  navigate("/login");
};