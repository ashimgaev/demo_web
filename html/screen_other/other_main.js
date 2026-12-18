function onTuneToChannelByNumberClick() {
	var cmdData = document.getElementById("tuneToChannelByNumberInputId").value;
	sendMainSelectEvent(0, cmdData);
}

function onTuneToChannelByIdClick() {
	var cmdData = document.getElementById("tuneToChannelByIdInputId").value;
	sendMainSelectEvent(1, cmdData);
}

function onTuneToChannelBySidClick() {
	var cmdData = document.getElementById("tuneToChannelBySidInputId").value;
	sendMainSelectEvent(2, cmdData);
}

function onTuneToARClick() {
	var cmdData = document.getElementById("tuneToARByIdInputId").value;
	sendMainSelectEvent(3, cmdData);
}

function onTuneByNeriticLinkClick() {
	var cmdData = document.getElementById("tuneByNereticLinkInputId").value;
	sendMainSelectEvent(4, cmdData);
}

function onSpecialCommandClick() {
	var cmdData = document.getElementById("specCommandInputId").value;
	sendMainSelectEvent(5, cmdData);
}

function onTestScreenLinkClick() {
	var cmdData = document.getElementById("testScreenLinkInputId").value;
	sendMainSelectEvent(6, btoa(cmdData));
}

