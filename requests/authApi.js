function requestOptions(data) {
  return {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
}

export async function login(user) {
  try {
    const response = await fetch("/api/auth/login", requestOptions(user));
    const data = await response.json();
    if (response.status === 200) return data;
    const error = new Error(data.message);
    throw error;
  } catch (error) {
    error = { message: error.message };
    throw error;
  }
}

export async function createUser(user) {
  try {
    const response = await fetch(
      `${process.env.DOMAIN}/api/auth/createUser`,
      requestOptions(user)
    );
    const data = await response.json();
    if (response.status === 201) return data;
    const error = new Error(data.message);
    throw error;
  } catch (error) {
    error = { message: error.message };
    throw error;
  }
}

export async function getUser() {
  try {
    const response = await fetch("/api/auth/user");
    const data = await response.json();
    if (response.status === 200) return data;
    const error = new Error(data.message);
    throw error;
  } catch (error) {
    error = { message: error.message };
    throw error;
  }
}

export async function logout() {
  try {
    const response = await fetch("/api/auth/logout", {
      method: "DELETE",
    });
    const data = await response.json();
    if (response.status === 200) return data;
    const error = new Error(data.message);
    throw error;
  } catch (error) {
    error = { message: error.message };
    throw error;
  }
}
