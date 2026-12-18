function sendMainSelectEvent(cmdType, cmdData) {
	var req = new XMLHttpRequest();
	var uri = otherSelectRequestUrl + cmdType + "&data=" + cmdData;
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}
