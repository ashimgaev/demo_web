function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function makeModel() {
	return send(palMakeModelUrl);
}

function getMainModel() {
	return send(palMainUrl);
}

function getViewModel() {
	return send(palViewModelUrl);
}

function sendConnectionUpdateEvent(status) {
	return send(palSetConnectionRequestUrl + status);
}

function sendClientStatusUpdateEvent(isBackground, isLowMemory, isAudioInterruption, isPhoneConnected) {
	return send(palSetClientStatusRequestUrl + "&isBackground=" + isBackground + "&isLowMemory=" + isLowMemory + "&isAudioInterruption=" + isAudioInterruption + "&isPhoneConnected=" + isPhoneConnected);
}

function sendClientInfoCreditsUpdateEvent(_server, _deviceId, _clientDeviceId) {
	return send(palSetClientInfoRequestUrl + "&credits_change=true" + "&server=" + _server + "&deviceId=" + _deviceId + "&clientDeviceId=" + _clientDeviceId);
}

function sendClientInfoCapabilitiesUpdateEvent(_enabledCaps) {
	return send(palSetClientInfoRequestUrl + "&capabilities_change=true" + "&enabledCaps=" + _enabledCaps);
}