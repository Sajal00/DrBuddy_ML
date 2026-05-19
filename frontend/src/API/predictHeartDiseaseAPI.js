const API_URL = "http://127.0.0.1:8000/predict-heart-disease";
const API_KEY = "hidromas-we-app-01~c^Dt0Oc32";

export const predictHeartDisease = async (patientMetrics) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "x-api-key": API_KEY,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(patientMetrics),
    });

    if (!response.ok) {
      // Catch HTTP errors like 401 Unauthorized, 404 Not Found, or 500 Server Crashes
      const errorText = await response.text();
      throw new Error(
        `Server Error (${response.status}): ${errorText || "Inference failed"}`,
      );
    }

    return await response.json(); // Returns the data (e.g., { prediction: 1 })
  } catch (error) {
    console.error("API Service Pipeline Failure:", error);
    throw error; // Pass the error back to the UI component to display
  }
};
