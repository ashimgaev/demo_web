var currenMainModel;

function Start() {
	UpdateViewAction();
	checkUpdates();
	
	UpdateTimeLineAction();
	updateTimeLine();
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

function updateTimeLine() {
	setTimeout(
  () => {
    UpdateTimeLineAction();
	updateTimeLine();
  },
  5 * 1000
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
			else if (asset.id == 5) { // AUDIO_TRACK
				document.getElementById("ArtistItemId").innerHTML = "Artist name: " + asset.item.short_item.artist_name;
				document.getElementById("SongItemId").innerHTML = "Song name: " + asset.item.short_item.album_name;
				setImage("AlbumLogoId", asset.item.logo);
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
		if (newMainModel.type == 5) {
			var viewModel = getResultsModel();
			currenMainModel = newMainModel;
			processView(viewModel);
		}
	}
}

function UpdateTimeLineAction() {
	var timeLineModel = getTimeLineModel();
	if (timeLineModel != null && timeLineModel.item != null) {
		if (currenMainModel != null && currenMainModel.type == 5) {
			var timeLine = document.getElementById("TimeLineId");
			timeLine.value = timeLineModel.item.progress;
		}
	}
}


