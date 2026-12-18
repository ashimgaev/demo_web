var mainDiv;
var currenMainModel;

function Start() {
	mainDiv = document.getElementById("MainDivId");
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
		if (newMainModel.type == 12) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("BodyTextId").innerHTML = "Body: " + model.item.bodyText;
				document.getElementById("TitleTextId").innerHTML = "Title: " + model.item.titleText;
				document.getElementById("SubTextId").innerHTML = "SubText: " + model.item.subText;
				document.getElementById("MsgTypeTextId").innerHTML = "Message type: " + model.item.msgType;
				document.getElementById("DisplayTypeTextId").innerHTML = "Display type: " + model.item.displayType;
				document.getElementById("LeftTextId").innerHTML = "Left fallback text: " + model.item.leftImageFallbackText;
				document.getElementById("RightTextId").innerHTML = "Right fallback text: " + model.item.rightImageFallbackText;
				
				if(model.item.btn_1) {
					var btn_1 = document.getElementById("btn_1Id");
					btn_1.innerHTML = model.item.btn_1.label;
					btn_1.onclick = function () {
						sentItemSelectEvent(model.item.btn_1.id);
					};
				}
				
				if(model.item.btn_2) {
					var btn_2 = document.getElementById("btn_2Id");
					btn_2.innerHTML = model.item.btn_2.label;
					btn_2.onclick = function () {
						sentItemSelectEvent(model.item.btn_2.id);
					};
				}
				
				if(model.item.btn_3) {
					var btn_3 = document.getElementById("btn_3Id");
					btn_3.innerHTML = model.item.btn_3.label;
					btn_3.onclick = function () {
						sentItemSelectEvent(model.item.btn_3.id);
					};
				}
				
				if(model.item.btn_dismiss) {
					var btn_dismiss = document.getElementById("btn_dismissId");
					btn_dismiss.innerHTML = model.item.btn_dismiss.label;
					btn_dismiss.onclick = function () {
						sentItemSelectEvent(model.item.btn_dismiss.id);
					};
				}
				
				setImage("leftLogoId", model.item.left_logo);
				setImage("rightLogoId", model.item.right_logo);
				setImage("iconId", model.item.icon);
			}
		}
	}
}



