File: frontend/src/services/api.js


1. Axios import

    import axios from "axios";

Axios is a JavaScript library used to make HTTP requests to the backend.

You use it for GET, POST, PATCH and DELETE requests.


2. Create Axios instance

    const api = axios.create({
      baseURL: `${import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"}/api`,
      headers: {
        "Content-Type": "application/json",
      },
    });

What is axios.create()?

It creates a customized Axios instance with predefined configuration.

What is baseURL?

It defines the common backend API address.

Your code uses:

    - import.meta.env.VITE_API_BASE_URL: Gets the API URL from your Vite environment variable.
    - ||: Uses the local backend address if the environment variable is not configured.
    - /api: Appends the API prefix.

For local development, the resulting URL is:

    http://127.0.0.1:8000/api

For deployment, it uses the configured environment variable.

Content-Type

    "Content-Type": "application/json"

Tells the backend that request data is being sent in JSON format.


3. Request interceptor

Most important part

Your code:

    api.interceptors.request.use((config) => {
      const token = localStorage.getItem("access_token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });

What is an interceptor?

An Axios interceptor allows us to execute logic before a request is sent or after a response is received.

You implemented a request interceptor.

Let's understand it:

    1. It retrieves the access token from localStorage.
    2. Checks whether the token exists.
    3. If it exists, attaches it to the Authorization header.
    4. Returns the modified request configuration.

Example header:

    Authorization: Bearer eyJhbGciOi...

Why use Bearer?

Because your Django backend uses JWT authentication and expects the access token in the Bearer authorization header.

Why use an interceptor instead of adding the token to every API request?

Because the interceptor automatically attaches the token to requests made through this Axios instance. It avoids repeating the same authentication code everywhere.


4. Export Axios instance

    export default api;

This allows other React files to import and reuse the configured Axios instance.

For example, in your App.jsx:

    import api from "./services/api";

    api.get("/projects/");
    api.post("/tasks/", payload);
    api.patch("/tasks/5/", payload);
    api.delete("/tasks/5/");

All these requests use the same base URL and request interceptor.


5. Complete request flow

    React component
            |
    Calls api.get() or api.post()
            |
    Axios instance
            |
    Applies base URL and JSON headers
            |
    Request interceptor
            |
    Attaches JWT access token
            |
    Django REST Framework
            |
    Authenticates and processes request


6. Important concepts from this file

    Concept                  Meaning
    -------------------------------------------------------------
    Axios                    HTTP request library
    axios.create()           Creates configured Axios instance
    baseURL                  Common API address
    import.meta.env          Accesses Vite environment variables
    Content-Type             Describes request data format
    Interceptor              Runs logic before request or after response
    Request interceptor      Modifies outgoing requests
    Authorization header     Sends authentication credentials
    Bearer token             JWT authentication format
    export default           Makes the API instance reusable


7. One important detail about your implementation

Your api.js currently contains a request interceptor only.

It does not contain a response interceptor or automatic refresh-token retry logic.

So don't claim that your frontend automatically refreshes expired access tokens. Your current implementation attaches the stored access token to requests, and the backend validates it.


----------------------------------------------------------------------

api.js - Interview questions and answers


1. What is Axios?

Answer:

    "Axios is a JavaScript library used to make HTTP requests between the frontend and backend. In my TaskFlow project, I used Axios to perform API operations such as GET, POST, PATCH and DELETE to communicate with Django REST Framework."


2. Why did you use axios.create()?

Answer:

    "axios.create() is used to create a customized Axios instance with common configuration settings. In my project, I used it to define the common base URL and JSON headers so I don't need to configure them separately for every API request."


3. What is baseURL? Why did you use environment variables?

Answer:

    "BaseURL is the common backend API address used for all API requests. I used Vite environment variables to configure different backend URLs for local development and production deployment. I also provided a local URL as a fallback."

Your code:

    baseURL: `${import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"}/api`

Remember:

    - VITE_API_BASE_URL -> Configured backend URL.
    - || -> Fallback when the variable is empty or unavailable.
    - /api -> Common API prefix.


4. Why did you use Content-Type: application/json?

Answer:

    "Content-Type: application/json tells the backend that the request body is being sent in JSON format. Since my React frontend communicates with Django REST Framework using JSON data, I configured this header in my Axios instance."


5. What is an Axios interceptor?

Answer:

    "An Axios interceptor allows us to execute common logic before sending a request or after receiving a response. In my project, I used a request interceptor to automatically attach the JWT access token to outgoing API requests."


6. How do you attach JWT tokens to API requests?

Answer:

    "I retrieve the access token from localStorage inside the request interceptor. If the token exists, I attach it to the Authorization header using the Bearer format. This allows the Django backend to authenticate the user."

Your code:

    api.interceptors.request.use((config) => {
      const token = localStorage.getItem("access_token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });


7. Why did you export the Axios instance?

Answer:

    "I exported the configured Axios instance so that I could reuse it across different React components and files. This avoids repeating the base URL, headers and authentication configuration in every API request."

Example:

    import api from "./services/api";

    api.get("/projects/");
    api.post("/tasks/", payload);


----------------------------------------------------------------------

Quick revision sheet

    Question                 Remember
    -------------------------------------------------------------
    Axios                    HTTP request library
    axios.create()           Customized Axios instance
    BaseURL                  Common backend URL
    Environment variable     Different configuration for development and production
    Content-Type             JSON request format
    Interceptor              Common request/response logic
    Bearer token             Sends JWT in Authorization header
    Export default           Reuse configured API instance
