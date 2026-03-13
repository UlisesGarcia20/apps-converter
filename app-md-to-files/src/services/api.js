const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const handleResponse = async (response) => {
  if (!response.ok) {
    let message = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const data = await response.json();
      if (data.detail) message = data.detail;
    } catch {
      // ignore parse error
    }
    throw new Error(message);
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const data = await response.json();
    throw new Error(data.detail ?? "Server returned JSON instead of file");
  }
  return response.blob();
};

export const convertMarkdown = async (files, format, useDefaultTemplate, templateFile) => {
  try {
    const formData = new FormData();
    for (const file of files) {
      formData.append("files", file);
    }
    formData.append("format", format);
    formData.append("use_default_template", String(useDefaultTemplate));
    if (templateFile) {
      formData.append("template", templateFile);
    }
    const response = await fetch(`${API_BASE_URL}/convert`, {
      method: "POST",
      body: formData,
    });
    return handleResponse(response);
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error(
        `Cannot connect to server. Make sure backend is running on ${API_BASE_URL}`
      );
    }
    throw error;
  }
};
