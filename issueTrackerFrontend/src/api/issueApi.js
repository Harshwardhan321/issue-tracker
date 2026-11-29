const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/issues";

async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}

export function getIssues({ status, search } = {}) {
    const params = new URLSearchParams();
    if (status) params.append("status", status);
    if (search) params.append("search", search);
    const query = params.toString();
    return request(query ? `${BASE_URL}?${query}` : BASE_URL);
}

export function getIssue(id) {
    return request(`${BASE_URL}/${id}`);
}

export function createIssue(issue) {
    return request(BASE_URL, {
        method: "POST",
        body: JSON.stringify(issue),
    });
}

export function updateIssue(id, issue) {
    return request(`${BASE_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(issue),
    });
}

export function deleteIssue(id) {
    return request(`${BASE_URL}/${id}`, { method: "DELETE" });
}