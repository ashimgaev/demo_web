function getMainModel() {
	var req = new XMLHttpRequest();
	req.open("GET", linearTunerMainUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getLinearTunerModel() {
	var req = new XMLHttpRequest();
	req.open("GET", linearTunerResultsModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function sendMainSelectEvent(index) {
	var req = new XMLHttpRequest();
	var uri = linearTunerSelectRequestUrl + index;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function resetModel() {
	var req = new XMLHttpRequest();
	req.open("GET", linearTunerResetModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}

function makeLinearTunerModel() {
	var req = new XMLHttpRequest();
	req.open("GET", linearTunerMakeModelUrl, false);
	req.send();
	return JSON.parse(req.responseText);
}