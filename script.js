// complete the js code
const fetchButton = document.getElementById("fetch-button");
const resultsDiv = document.getElementById("results");

const cache = new Map();

const fetchData = async () => {
	let cacheKey='c3a9a6b376msh528c0d78a1c317ap1759efjsn28df182c8b4f'
	if(cache.get(cacheKey)){
		if(Date.now()-cache.get(cacheKey).timestamp<=60*1000){
			return cache.get(cacheKey).data
		}
	}
  // implement the caching here and store data in cache variable

  console.log("Making API call");
  const response = await fetch("https://opentdb.com/api.php?amount=3");
  const data = await response.json();

  cache.set(cacheKey, {
    timestamp: Date.now(),
    data: data,
  });

  return data;
};

const displayData = (data) => {
  const question = data.results[0].question;
  resultsDiv.textContent = question;
};

fetchButton.addEventListener("click", async () => {
  const data = await fetchData();
  displayData(data);
});
