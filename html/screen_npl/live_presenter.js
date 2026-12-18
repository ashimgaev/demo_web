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

function processLiveView(model) {
	if(model.items) {
        if(model.isAdClip == true) {
            document.getElementById("LivePresenterLablelId").innerHTML = "Live Presenter: Ad Clip";
        } else {
            document.getElementById("LivePresenterLablelId").innerHTML = "Live Presenter: Live Stream";
        }
        document.getElementById("ChannelItemDivId");
		for (var i=0; i<model.items.length; i++) {
			var asset = model.items[i];
			if (asset.id == 0) { // Live Channel asset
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
			else if (asset.id == 1) { // Show asset
				var showDiv= document.getElementById("ShowItemDivId");
				showDiv.unselectable = "on";
				showDiv.draggable=true;
				showDiv.style.cursor = "pointer";
				var showId = asset.id;
				showDiv.ondragstart = function (ev) {
					var obj = {details: nplShowDetailsRequestUrl + showId, favorites: nplAddToFavoritesRequestUrl + showId, presets: nplAddToPresetsRequestUrl + showId};
					ev.dataTransfer.setData("text", JSON.stringify(obj));
				};
				var showDesc = asset.item.desc.substring(0, 30);
				document.getElementById("ShowItemId").innerHTML = showDesc + "...";
			}
			else if (asset.id == 2) { // Cut asset
				document.getElementById("ArtistItemId").innerHTML = "Artist name: " + asset.item.short_item.artist_name;
				document.getElementById("SongItemId").innerHTML = "Song name: " + asset.item.short_item.song_name;
				setImage("AlbumLogoId", asset.item.logo);
			}
            else if (asset.id == 15) { // Ad Metadata asset
				document.getElementById("ArtistItemId").innerHTML = "Artist name: " + asset.item.short_item.artist_name;
				document.getElementById("SongItemId").innerHTML = "Song name: " + asset.item.short_item.song_name;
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
					else if (buttonModel.id == 8) { // SET SONG ALERT
						document.getElementById("BtnSetSongAlertId").disabled = buttonModel.disabled;
						document.getElementById("BtnSetSongAlertId").onclick = function(event){
							sendMainSelectEvent(3, 8);
						};
					}
					else if (buttonModel.id == 9) { // SET ARTIST ALERT
						document.getElementById("BtnSetArtistAlertId").disabled = buttonModel.disabled;
						document.getElementById("BtnSetArtistAlertId").onclick = function(event){
							sendMainSelectEvent(3, 9);
						};
					}
				}
			}
			else if (asset.id == 10) { // CONTEXTUAL_LINK asset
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
			else if (asset.id == 13) { // DMCA_INFO asset
				var dmcaDiv= document.getElementById("DmcaItemDivId");
				dmcaDiv.unselectable = "on";
				dmcaDiv.style.cursor = "pointer";
				document.getElementById("BwdSkipId").innerHTML = "Bwd Skip Remaining: " + asset.item.bwdRemaining;
				document.getElementById("FwdSkipId").innerHTML = "Fwd Skip Remaining: " + asset.item.fwdRemaining;
			}
		}
	}
}

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		if (newMainModel.type == 1) {
			var viewModel = getResultsModel();
			currenMainModel = newMainModel;
			processLiveView(viewModel);
		}
	}
}



