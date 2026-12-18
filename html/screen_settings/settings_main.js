var userSettingsTable;
var emmaSettingsTable;
var currenMainModel;


function Start() {
	userSettingsTable = new SettingsTable("UserSettingsTableId");
	emmaSettingsTable = new SettingsTable("EmmaSettingsTableId");
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function SettingsTable(elementId) {
	this.mCurTr = null;
	this.table = document.getElementById(elementId);
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(ItemAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.innerHTML = ItemAsset.name;
		
		if(ItemAsset.type == 0) {
			var chBox = document.createElement("input");
			chBox.type = "checkbox";
			chBox.checked = ItemAsset.item.value;
			chBox.id = ItemAsset.name;
			chBox.onchange = function (ev) {
				sendMainSelectEvent(chBox.id);
			};
			
			td.appendChild(chBox);
		}
		else if(ItemAsset.type == 1) {
			var comboBox = document.createElement("select");
			for(var i=0; i<ItemAsset.item.names.length; i++) {
				var opt = document.createElement("option");
				opt.value = i;
				opt.innerHTML = ItemAsset.item.names[i];
				comboBox.appendChild(opt);
			}
			
			comboBox.value = ItemAsset.item.value;
			
			comboBox.onchange = function() {
				if (comboBox.value != -1) {
					sendEnumSelectEvent(ItemAsset.name, comboBox.value);
				}
			}
			
			td.appendChild(comboBox);
		}
		
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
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
		
		userSettingsTable.clear("");
		if(model.userSettings) {
			for (var i=0; i<model.userSettings.length; i++) {
				userSettingsTable.addTile(model.userSettings[i]);
			}
		} 
		
		emmaSettingsTable.clear("");
		if(model.emmaSettings) {
			for (var i=0; i<model.emmaSettings.length; i++) {
				emmaSettingsTable.addTile(model.emmaSettings[i]);
			}
		} 
	}
}



