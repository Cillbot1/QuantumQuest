const API_BASE = "http://127.0.0.1:5000/api";

function getToken() {
  return localStorage.getItem("token");
}

function getAuthHeaders() {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function handleResponse(response) {
  let data = {};

  try {
    data = await response.json();
  } catch {
    throw new Error(`HTTP ${response.status}: non-JSON response`);
  }

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      throw new Error("Your session has expired. Please log in again.");
    }

    throw new Error(
      data.error ||
      data.message ||
      `HTTP ${response.status}`
    );
  }

  return data;
}

export async function registerUser(username, password) {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ username, password }),
  });

  return handleResponse(response);
}

export async function loginUser(username, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ username, password }),
  });

  return handleResponse(response);
}

export async function fetchDashboard() {
  const response = await fetch(`${API_BASE}/dashboard/me`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function fetchLearnTopics() {
  const response = await fetch(`${API_BASE}/learn/topics`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function fetchLearnTopic(topicId) {
  const response = await fetch(`${API_BASE}/learn/topics/${topicId}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function fetchCredits() {
  const response = await fetch(`${API_BASE}/credits/`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function startQuiz(level) {
  const response = await fetch(`${API_BASE}/quiz/start/${level}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function submitQuiz(level, answers) {
  const response = await fetch(`${API_BASE}/quiz/submit`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ level, answers }),
  });

  return handleResponse(response);
}

export async function startSchrodin() {
  const response = await fetch(`${API_BASE}/games/schrodin/start`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function submitSchrodin(guess, probabilities) {
  const response = await fetch(`${API_BASE}/games/schrodin/submit`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ guess, probabilities }),
  });

  return handleResponse(response);
}

export async function startEntangle() {
  const response = await fetch(`${API_BASE}/games/entangle/start`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function submitEntangle(guess_A, guess_B, entangled_state) {
  const response = await fetch(`${API_BASE}/games/entangle/submit`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ guess_A, guess_B, entangled_state }),
  });

  return handleResponse(response);
}

export async function startCircuit() {
  const response = await fetch(`${API_BASE}/games/circuit/start`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function submitCircuit(sequence) {
  const response = await fetch(`${API_BASE}/games/circuit/submit`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ sequence }),
  });

  return handleResponse(response);
}