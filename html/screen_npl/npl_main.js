var currenMainModel;


function Start() {
	makeModel();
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

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		if (!currenMainModel || currenMainModel.type != newMainModel.type) {
			var mainFrame = document.getElementById("MainFrameId");
			if (newMainModel.type == 0) {
				mainFrame.src = "empty_presenter.html";
			}
			else if (newMainModel.type == 1) {
				mainFrame.src = "live_presenter.html";
			}
			else if (newMainModel.type == 2) {
				mainFrame.src = "aod_presenter.html";
			}
			else if (newMainModel.type == 3) {
				mainFrame.src = "artist_radio_presenter.html";
			}
			else if (newMainModel.type == 4) {
				mainFrame.src = "pxp_presenter.html";
			}
			else {
				mainFrame.src = "mix_channel_presenter.html";
			}
		}
		currenMainModel = newMainModel;
		var audioSrcLabel = document.getElementById("AudioSrourceId");
		if (newMainModel.audioSrc == 1) {
			audioSrcLabel.innerHTML = "Audio Source: IP";
		}
		else if (newMainModel.audioSrc == 2) {
			audioSrcLabel.innerHTML = "Audio Source: SAT";
		}
		else {
			audioSrcLabel.innerHTML = "Audio Source: Unknown";
		}
	}
}



