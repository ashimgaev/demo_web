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

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		if (newMainModel.type == 2) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				document.getElementById("ShortNameId").innerHTML = "shortName: " + model.item.shortName;
				document.getElementById("KeyId").innerHTML = "key: " + model.item.key;
				document.getElementById("GuidId").innerHTML = "guid: " + model.item.guid;
				
				document.getElementById("DynamicTypeId").innerHTML = "type: " + model.item.dynamicContent.type;
				document.getElementById("DynamicDescId").innerHTML = "desc: " + model.item.dynamicContent.desc;
				
				setImage("bgImageId", model.item.bg_image);
				setImage("logoImageId", model.item.logo_image);
			}
		}
	}
}



