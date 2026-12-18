var currenMainModel;

function allowDrop(ev) {
  ev.preventDefault();
}


function onPresetsDrop(ev, slot) {
  ev.preventDefault();
  var data = JSON.parse(ev.dataTransfer.getData("text"));
  var url = data.presets;
  send(url + "&slot=" + slot);
}

function Start() {
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function fillPresets(viewModel) {
		for (var i=0; i<5; i++) {
			var ItemAsset = viewModel.items[i];
			var targertId = "preset_" + ItemAsset.key;
			var targetVew = document.getElementById(targertId);
			
			if(targetVew != null) {
				if (ItemAsset.isEmpty == true) {
					targetVew.innerHTML = "empty";
				} else {
					targetVew.innerHTML = ItemAsset.item.desc;
					let _id = ItemAsset.id;
					targetVew.unselectable = "on";
					targetVew.draggable=true;
					targetVew.ondragstart = function (ev) {
						var obj = {details: presetsShowDetailsRequestUrl + _id};
						ev.dataTransfer.setData("text", JSON.stringify(obj));
					};
					
					targetVew.onclick = function (ev) {
						sendMainSelectEvent(_id);
					};
				}
			}
		}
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
		var model = getResultsModel();
		currenMainModel = newMainModel;
		if(model.items.length > 0) {
			this.fillPresets(model);
		}
	}
}



