function sendRequest(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainViewModel() {
	return sendRequest(mainModelUrl);
}

function getFaultsViewModel() {
	return sendRequest(faultsModelUrl);
}

function getSvcEventsViewModel() {
	return sendRequest(svcEventsModelUrl);
}

function getSvcStatesViewModel() {
	return sendRequest(svcStatesModelUrl);
}

function getDemoLogsViewModel() {
	return sendRequest(demoLogsModelUrl);
}

function getDetailsViewModel() {
	return sendRequest(itemDetailsMainUrl);
}

function setActiveScreen(name) {
	return sendRequest(setActiveScreenUrl + name);
}

function getHeartBeatViewModel() {
	return sendRequest(getHeartBeatModelUrl);
}

function updateHeartBeatViewModel() {
	return sendRequest(updateHeartBeatModelUrl);
}