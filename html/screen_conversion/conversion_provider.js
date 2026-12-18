function getMainModel() {
	var req = new XMLHttpRequest();
	req.open("GET", conversionMainUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getResultsModel() {
	var req = new XMLHttpRequest();
	req.open("GET", conversionResultsModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function sendMainSelectEvent(index) {
	var req = new XMLHttpRequest();
	var uri = conversionSelectRequestUrl + index;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function resetModel() {
	var req = new XMLHttpRequest();
	req.open("GET", conversionResetModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function makeModel(type) {
	var req = new XMLHttpRequest();
	req.open("GET", conversionMakeModelUrl + type, false);
	req.send();
	return JSON.parse(req.responseText);
}