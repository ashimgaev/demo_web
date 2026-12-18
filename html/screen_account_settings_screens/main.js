var fieldsTable;
var currenMainModel;
var screenValuesGetters;

function Start() {
	fieldsTable = new FieldsTable();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function sendAction(id) {
	var valuesStr = "";
	if (screenValuesGetters.length > 0) {
		for (var i=0; i<screenValuesGetters.length; i++) {
			valuesStr = valuesStr + screenValuesGetters[i]();
			if (i != screenValuesGetters.length-1) {
				valuesStr = valuesStr + "^";
			}
		}
	}
	sendMainSelectEvent(id, valuesStr);
}

function addField(tableObject, FieldAsset) {
	var td = document.createElement("td");
	td.className = "AssetRowStyle";
	td.id = FieldAsset.id;
	
	var fieldTypeLabel = document.createElement("p");
	fieldTypeLabel.innerHTML = "field type: " + FieldAsset.field_type;
	td.appendChild(fieldTypeLabel);
	
	if (FieldAsset.type == 2) { // INPUT_TEXT = 2,
		var fieldTextInput = document.createElement("input");
		fieldTextInput.type = "text";
		fieldTextInput.size = 40;
		if (FieldAsset.filledValue.length > 0) {
			fieldTextInput.value = FieldAsset.filledValue;
		} else if (FieldAsset._val.length > 0) {
			fieldTextInput.value = FieldAsset._val;
		}
		td.appendChild(fieldTextInput);
		
		if (FieldAsset.hasAction == true) {
			var actionButton = document.createElement("button");
			actionButton.innerHTML = "Apply";
			var id = FieldAsset.id;
			actionButton.onclick = function () {
				sendAction(id);
			};
			td.appendChild(actionButton);
		}
		
		var id = FieldAsset.id;
		var valueGetter = function () {
			return "" + id + "|" + fieldTextInput.value;
		};
		screenValuesGetters.push(valueGetter);
	}
	else if (FieldAsset.type == 3) { // BUTTON = 3,
		var fieldButton = document.createElement("button");
		fieldButton.innerHTML = FieldAsset.name;
		var id = FieldAsset.id;
		fieldButton.onclick = function () {
			sendAction(id);
		};
		td.appendChild(fieldButton);
	}
	else if (FieldAsset.type == 1 || FieldAsset.type == 4) { // STATIC_TEXT = 1, IMAGE = 4
		var fieldNameLabel = document.createElement("p");
		fieldNameLabel.innerHTML = "field name: "+ FieldAsset.name;
		td.appendChild(fieldNameLabel);
		
		var fieldValueLabel = document.createElement("p");
		fieldValueLabel.innerHTML = "field value: " + FieldAsset._val;
		td.appendChild(fieldValueLabel);
	} 
	
	td.unselectable = "on";
	td.draggable=true;
	td.ondragstart = function (ev) {
		var obj = {details: accountSettingsShowDetailsRequestUrl + td.id, favorites: "", index: td.id};
		ev.dataTransfer.setData("text", JSON.stringify(obj));
	};
	
	tableObject.appendChild(td);
	
	// If it is group of items.
	if (FieldAsset.items && FieldAsset.items.length > 0) {
		for (var i=0; i<FieldAsset.items.length; i++) {
			addField(tableObject, FieldAsset.items[i]);
		}
	}
}

function FieldsTable() {
	this.table = document.getElementById("FieldsTableId");
	this.addTile = function(ItemAsset) {
		var mCurTr = document.createElement("tr");
		this.table.appendChild(mCurTr);
		addField(mCurTr, ItemAsset);
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		screenValuesGetters = [];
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
		currenMainModel = newMainModel;
		
		var screen = getSubscriptionModel();
		fieldsTable.clear("");
		
		if (screen.model != null) {
			var pScreenName = document.getElementById("ScreenLabelId");
			pScreenName.innerHTML = "Screen: " + screen.model.name;
			if(screen.model.items && screen.model.items.length>0) {
				for (var i=0; i<screen.model.items.length; i++) {
					fieldsTable.addTile(screen.model.items[i]);
				}
			} 
			else {
				fieldsTable.clear(screen.model.status);
			}
		} else {
			var pScreenName = document.getElementById("ScreenLabelId");
			pScreenName.innerHTML = "ERROR status";
		}
	}
}



