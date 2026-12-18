var currenMainModel;

function Start() {
	UpdateViewAction();
	checkUpdates();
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

function processView(model) {
	if(model.items) {
		for (var i=0; i<model.items.length; i++) {
			var asset = model.items[i];
			if (asset.id == 0) {
				var channelDiv= document.getElementById("ChannelItemDivId");
				channelDiv.unselectable = "on";
				channelDiv.draggable=true;
				channelDiv.style.cursor = "pointer";
				var chId = asset.id;
				channelDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + chId, favorites: nplAddToFavoritesRequestUrl + chId, presets: nplAddToPresetsRequestUrl + chId };
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				document.getElementById("ChannelItemId").innerHTML = asset.item.short_item.desc;
				setImage("ChannelLogoId", asset.item.logo);
			}
			else if (asset.id == 6) { // Home Team
				var homeTeamDiv= document.getElementById("HomeTeamItemDivId");
				homeTeamDiv.unselectable = "on";
				homeTeamDiv.draggable=true;
				homeTeamDiv.style.cursor = "pointer";
				var homeTeamId = asset.id;
				homeTeamDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + homeTeamId, favorites: nplAddToFavoritesRequestUrl + homeTeamId, presets: nplAddToPresetsRequestUrl + homeTeamId };
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				var homeTeamDesc = asset.item.name;
				document.getElementById("HomeTeamItemId").innerHTML = "Home Team: " + homeTeamDesc;
			}
			else if (asset.id == 7) { // Away Team
				var awayTeamDiv= document.getElementById("AwayTeamItemDivId");
				awayTeamDiv.unselectable = "on";
				awayTeamDiv.draggable=true;
				awayTeamDiv.style.cursor = "pointer";
				var awayTeamId = asset.id;
				awayTeamDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + awayTeamId, favorites: nplAddToFavoritesRequestUrl + awayTeamId, presets: nplAddToPresetsRequestUrl + awayTeamId };
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				var awayTeamDesc = asset.item.name;
				document.getElementById("AwayTeamItemId").innerHTML = "Away Team: " + awayTeamDesc;
			}
			else if (asset.id == 8) { // League
				var leagueDiv= document.getElementById("LeagueItemDivId");
				leagueDiv.unselectable = "on";
				leagueDiv.draggable=true;
				leagueDiv.style.cursor = "pointer";
				var leagueId = asset.id;
				leagueDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + leagueId, favorites: "", presets: "" };
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				var leagueDesc = asset.item.name;
				document.getElementById("LeagueItemId").innerHTML = "League: " + leagueDesc;
			}
			else if (asset.id == 9) { // Event
				var eventDiv= document.getElementById("EventItemDivId");
				
				eventDiv.innerHTML = "";
				
				eventDiv.unselectable = "on";
				eventDiv.draggable=true;
				eventDiv.style.cursor = "pointer";
				var eventId = asset.id;
				eventDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + eventId, favorites: nplAddToFavoritesRequestUrl + eventId, presets: nplAddToPresetsRequestUrl + eventId };
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				
				var eventTitle = document.createElement("b");
				eventTitle.innerHTML = "Live Event";
				eventDiv.appendChild(eventTitle);
				
				var division = document.createElement("p");
				division.innerHTML = asset.item.division_display;
				eventDiv.appendChild(division);
				
				var score_line = document.createElement("p");
				score_line.innerHTML = asset.item.home_score + "(H) - " + asset.item.away_score + "(A)";
				eventDiv.appendChild(score_line);
				
				var possesion = document.createElement("p");
				possesion.innerHTML = "possesion: " + asset.item.possesion;
				eventDiv.appendChild(possesion);
			}
			else if (asset.id == 14) { // Delayed Sports Event
				var eventDiv= document.getElementById("DelayedEventItemDivId");
				eventDiv.innerHTML = "";
				
				if(asset.item != null) {
					eventDiv.unselectable = "on";
					eventDiv.draggable=true;
					eventDiv.style.cursor = "pointer";
					var eventId = asset.id;
					eventDiv.ondragstart = function (ev) {
						var obj = {details: nplShowDetailsRequestUrl + eventId, favorites: nplAddToFavoritesRequestUrl + eventId, presets: nplAddToPresetsRequestUrl + eventId };
						ev.dataTransfer.setData("text", JSON.stringify(obj));
					};
					
					var eventTitle = document.createElement("b");
					eventTitle.innerHTML = "Delayed Event";
					eventDiv.appendChild(eventTitle);
					
					var eventString = document.createElement("p");
					eventString.innerHTML = asset.item.delayedEventString;
					eventDiv.appendChild(eventString);
					
					var division = document.createElement("p");
					division.innerHTML = asset.item.division_display;
					eventDiv.appendChild(division);
					
					var possesion = document.createElement("p");
					possesion.innerHTML = "possesion: " + asset.item.possesion;
					eventDiv.appendChild(possesion);
					eventDiv.style.visibility  = "visible";
				} else {
					eventDiv.style.visibility  = "hidden";
				}
			}
			else if (asset.id == 3) { // Player controls
				for (var j=0; j<asset.item.items.length; j++) {
					var buttonModel = asset.item.items[j];
					if (buttonModel.id == 0) { // SKIP_BACK
						document.getElementById("BtnSkipBackId").disabled = buttonModel.disabled;
						document.getElementById("BtnSkipBackId").onclick = function(event){
							sendMainSelectEvent(3, 0);
						};
					}
					else if (buttonModel.id == 1) { // PLAY_PAUSE
						var playePauseBtn = document.getElementById("BtnPlayPauseId");
						playePauseBtn.disabled = buttonModel.disabled;
						playePauseBtn.onclick = function(event){
							sendMainSelectEvent(3, 1);
						};
						if (buttonModel.subType == 1) { // PLAY
							playePauseBtn.innerHTML = "Pause";
						}
						else if (buttonModel.subType == 2) { // PAUSE
							playePauseBtn.innerHTML = "Play";
						}
					}
					else if (buttonModel.id == 2) { // SKIP_FORWARD
						document.getElementById("BtnSkipNextId").disabled = buttonModel.disabled;
						document.getElementById("BtnSkipNextId").onclick = function(event){
							sendMainSelectEvent(3, 2);
						};
					}
					else if (buttonModel.id == 3) { // NEXT_CH
						document.getElementById("BtnNextChId").onclick = function(event){
							sendMainSelectEvent(3, 3);
						};
					}
					else if (buttonModel.id == 4) { // PREV_CH
						document.getElementById("BtnPrevChId").onclick = function(event){
							sendMainSelectEvent(3, 4);
						};
					}
					else if (buttonModel.id == 5) { // GO_TO_LIVE
						document.getElementById("BtnGoToLiveId").disabled = buttonModel.disabled;
						document.getElementById("BtnGoToLiveId").onclick = function(event){
							sendMainSelectEvent(3, 5);
						};
					}
				}
			}
			else if (asset.id == 10) { // CONTEXTUAL_LINK
				var contextualLinkDiv = document.getElementById("ContextaulLinkDivId");
				if (asset.item.enabled == true) {
					contextualLinkDiv.style.visibility  = "visible";
					contextualLinkDiv.draggable=true;
					contextualLinkDiv.style.cursor = "pointer";
					document.getElementById("ContextaulLinkActionId").innerHTML = "ContextaulLink: " + asset.item.action;;
					var contextualLinkBtn = document.getElementById("ContextaulLinkBtnId");
					contextualLinkBtn.innerHTML = asset.item.btnText;
					contextualLinkBtn.onclick = function(event){
						sendMainSelectEvent(10, 0);
					};
					contextualLinkDiv.ondragstart = function (ev) {
						var obj = {details: nplShowDetailsRequestUrl + asset.id, favorites: "", presets: ""};
						ev.dataTransfer.setData("text", JSON.stringify(obj));
					};
				} 
				else {
					contextualLinkDiv.style.visibility  = "hidden";
				}
			}
		}
	}
}

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		if (newMainModel.type == 4) {
			var viewModel = getResultsModel();
			currenMainModel = newMainModel;
			processView(viewModel);
		}
	}
}



