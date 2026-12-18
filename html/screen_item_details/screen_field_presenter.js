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
		if (newMainModel.type == 11) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("nameId").innerHTML = "name: " + model.item.name;
				document.getElementById("valueId").innerHTML = "value: " + model.item._val;
				document.getElementById("filledValueId").innerHTML = "filled value: " + model.item.filledValue;
				document.getElementById("actionId").innerHTML = "action: " + model.item.action;
				document.getElementById("field_typeId").innerHTML = "field type: " + model.item.field_type;
				document.getElementById("descId").innerHTML = "description: " + model.item.desc;
				document.getElementById("displayOrderId").innerHTML = "display order: " + model.item.displayOrder;
				document.getElementById("requiresValidationId").innerHTML = "requires validation: " + model.item.requiresValidation;
				document.getElementById("optionalId").innerHTML = "is optional: " + model.item.optional;
				
				setImage("LogoId", model.item.logo);
				var mainDivObject = document.getElementById("MainDivId");
				for (var i=0; i<model.item.viewAttributes.length; i++) {
					var viewAttr = document.createElement("p");
					viewAttr.innerHTML = model.item.viewAttributes[i].name + " - " + model.item.viewAttributes[i].value;
					mainDivObject.appendChild(viewAttr);
				}
			}
		}
	}
}