The frontend implements a dynamic search interface that allows users to filter inventory data based on multiple criteria. The search logic works as follows:

1. User Input Collection

The UI provides the following input fields:

Product name (text input)
Category (dropdown)
Minimum price (number input)
Maximum price (number input)

When the user clicks the Search button, all input values are collected.

2. Query Parameter Construction

The frontend dynamically builds the API query string using only the fields provided by the user.

Example:

const params = new URLSearchParams();

if (q) params.append("q", q);
if (category) params.append("category", category);
if (minPrice) params.append("minPrice", minPrice);
if (maxPrice) params.append("maxPrice", maxPrice);

const url = `/search?${params.toString()}`;

This ensures:

No unnecessary parameters are sent
Backend receives only relevant filters


3. API Call

The frontend sends a GET request using fetch():

fetch(url)
  .then(res => res.json())
  .then(data => renderResults(data));


4. Result Rendering

If data exists → display in list/table
If empty → show “No results found”

This ensures clear feedback to the user.

5. Case Handling

Empty search → fetch all results
Partial matches supported via backend
Multiple filters can be applied together

Performance Improvement (For Large Datasets)
Debounced Search (Recommended Improvement)

For large datasets or real-time search, sending an API request on every keystroke can overload the server and reduce performance.

To optimize this, debouncing can be implemented.

What is Debouncing?

Debouncing ensures that the API call is triggered only after the user stops typing for a short duration (e.g., 300ms).

Example Implementation
let timeout;

function handleSearchInput(value) {
  clearTimeout(timeout);

  timeout = setTimeout(() => {
    performSearch(value);
  }, 300);
}
Benefits
Reduces unnecessary API calls
Improves frontend responsiveness
Decreases server load
Enhances user experience


Summary

The frontend builds query parameters dynamically
Communicates with backend via REST API
Displays results clearly
Uses debouncing (recommended) for scalability