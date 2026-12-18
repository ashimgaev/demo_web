function getMainModel() {
	var req = new XMLHttpRequest();
	req.open("GET", favoritesMainUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getResultsModel() {
	var req = new XMLHttpRequest();
	req.open("GET", favoritesResultsModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function sendMainSelectEvent(index) {
	var req = new XMLHttpRequest();
	var uri = favoritesSelectRequestUrl + index;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function resetModel() {
	var req = new XMLHttpRequest();
	req.open("GET", favoritesResetModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function makeModel() {
	var req = new XMLHttpRequest();
	req.open("GET", favoritesMakeModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function sendRemoveEvent(index) {
	var req = new XMLHttpRequest();
	var uri = favoritesRemoveRequestUrl + index;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function sendRemoveAllEvent(index) {
	var req = new XMLHttpRequest();
	var uri = favoritesRemoveAllRequestUrl + index;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}
