var currenMainModel;
var KnownCreds;
var ServerCredsMap;
var DEVICE_SEPARATOR = "<-->";

function Credits(_deviceId, _clientDeviceId, _desc) {
	this.deviceId = _deviceId;
	this.clientDeviceId = _clientDeviceId;
	this.desc = _desc;
}

function rebuildServerAndCredits(server, deviceId, clientDeviceId) {
	var servers = document.getElementById("serverSelectId");
	servers.innerHTML = "";
	for (let sEntry of ServerCredsMap) {
		let serverOpt = document.createElement("option");
		serverOpt.innerHTML = sEntry[0];
		servers.appendChild(serverOpt);
	}
	
	var creditsElement = document.getElementById("deviceSelectId");
	creditsElement.innerHTML = "";
	for (let crEntry of ServerCredsMap.get(server)) {
		let credOpt = document.createElement("option");
		let credits = KnownCreds.get(crEntry);
		credOpt.innerHTML = credits.deviceId + DEVICE_SEPARATOR + credits.clientDeviceId;
		if( credits.desc != "") {
			credOpt.innerHTML += DEVICE_SEPARATOR + credits.desc;
		}
		creditsElement.appendChild(credOpt);
	}
	
	if(deviceId != "" && clientDeviceId != "") {
		creditsElement.value = deviceId + DEVICE_SEPARATOR + clientDeviceId;
	}
	
	servers.value = server;
}

function rebuildClientCapabilities(capListModel) {
	var mainDiv = document.getElementById("CapabilitiesMainDivId");
	mainDiv.innerHTML = "";
	for (let capModel of capListModel) {
		let divObj = document.createElement("div");
		let inputObj = document.createElement("input");
		inputObj.type = "checkbox";
		inputObj.name = "CapabilitiesGroup";
		inputObj.checked = capModel.ebabled;
		inputObj.enumVal = capModel.enumVal;
		let labelObj = document.createElement("label");
		labelObj.for = "CapabilitiesGroup";
		labelObj.innerHTML = capModel.name;
		divObj.appendChild(inputObj);
		divObj.appendChild(labelObj);
		mainDiv.appendChild(divObj);
	}
}

function Start() {
	KnownCreds = new Map();
	KnownCreds.set("1", new Credits("436377884", "W8650DWJ", ""));
	KnownCreds.set("2", new Credits("4294985831", "B568496F99LQ", ""));
	KnownCreds.set("3", new Credits("4294986083", "B569496F95CR", "FAST"));
	KnownCreds.set("4", new Credits("4294995532", "B998Q69F86CL", ""));
	KnownCreds.set("5", new Credits("4294988610", "B969495893QQ", "FAST"));
	KnownCreds.set("6", new Credits("4294982536", "B999L65CC3H9", ""));
	
	ServerCredsMap = new Map();
	{
		let credits = [];
		credits.push("1");
		credits.push("4");
		ServerCredsMap.set("player-devintever3.mountain.siriusxm.com", credits);
	}
	{
		let credits = [];
		credits.push("1");
		ServerCredsMap.set("streamingapi-emma1-beta.mountain.siriusxm.com", credits);
	}
	{
		let credits = [];
		credits.push("5");
		ServerCredsMap.set("streamingapi-emma1-stage.mountain.siriusxm.com", credits);
	}
	{
		let credits = [];
		credits.push("3");
		ServerCredsMap.set("streamingapi-dev-wb.mountain.siriusxm.com", credits);
	}
	{
		let credits = [];
		credits.push("6");
		ServerCredsMap.set("streamingapi-emma23-dcg2-qa.mountain.siriusxm.com", credits);
	}
	
	
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function buildView(viewModel) {
	if(viewModel.connection.status == true) {
		document.getElementById("connectedId").checked = true;
	} else {
		document.getElementById("disconnectedId").checked = true;
	}
	
	document.getElementById("isBackgroundId").checked = viewModel.client_status.isBackground;
	document.getElementById("isLowMemoryId").checked = viewModel.client_status.isLowMemory;
	document.getElementById("isAudioInterruptionId").checked = viewModel.client_status.isAudioInterruption;
	document.getElementById("isPhoneConnectedId").checked = viewModel.client_status.isPhoneConnected;
	
	rebuildServerAndCredits(viewModel.client_info.apiDomainOverride, viewModel.client_info.deviceId, viewModel.client_info.clientDeviceId);
	
	rebuildClientCapabilities(viewModel.client_info.clientCapabilities);
	
}

function onServerChange() {
	var servers = document.getElementById("serverSelectId");
	rebuildServerAndCredits(servers.value, "", "");
}

function onConnectionChanged(cStatus) {
	sendConnectionUpdateEvent(cStatus);
}

function onClientStatusSubmitClick() {
	let isBackground = document.getElementById("isBackgroundId").checked.toString();
	let isLowMemory = document.getElementById("isLowMemoryId").checked.toString();
	let isAudioInterruption = document.getElementById("isAudioInterruptionId").checked.toString();
	let isPhoneConnected = document.getElementById("isPhoneConnectedId").checked.toString();
	sendClientStatusUpdateEvent(isBackground, isLowMemory, isAudioInterruption, isPhoneConnected);
}

function onClientInfoCreditsSubmitClick() {
	var servers = document.getElementById("serverSelectId");
	var credits = document.getElementById("deviceSelectId");
	let credparts = credits.value.split(DEVICE_SEPARATOR);
	sendClientInfoCreditsUpdateEvent(servers.value, credparts[0], credparts[1]);
}

function onClientStatusCapabilitiesSubmitClick() {
	let mainDivObj = document.getElementById("CapabilitiesMainDivId");
	var childs = mainDivObj.getElementsByTagName('div');

	var enabledList = "";
	for( i=0; i< childs.length; i++ ){
		var childCheckBox = childs[i].getElementsByTagName('input')[0];
		if(childCheckBox.checked == true) {
			if(enabledList.length > 0) {
				enabledList = enabledList + ",";
			}
			enabledList = enabledList + childCheckBox.enumVal.toString();
		}
	}
	sendClientInfoCapabilitiesUpdateEvent(enabledList);
}

function checkUpdates() {
	setTimeout(
  () => {
    UpdateViewAction();
	checkUpdates();
  },
  1 * 1000
 );
}

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.lud != currenMainModel.lud)) {
		var model = getViewModel();
		currenMainModel = newMainModel;
		this.buildView(model);
	}
}



